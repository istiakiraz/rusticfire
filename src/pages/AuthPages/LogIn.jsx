import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Cookies from "js-cookie";
import { setUserToken } from "../../redux/userTokenSlice";
import { setUser } from "../../redux/userSlice";

export default function LogIn() {
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // console.log(location)

  const dispatch = useDispatch();

  // API calling
  const axiosPublic = useAxiosPublic();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { mutate: loginUser, isPending } = useMutation({
    mutationKey: ["logIn"],
    mutationFn: async (data) => {
      const res = await axiosPublic.post("/login", data);
      return res?.data;
    },
    onSuccess: (res) => {
      //  console.log(res?.data?.user)

      const userData = res?.data?.user;
      const accessToken = res?.data?.token?.original?.access_token;

      Cookies.set("accessToken", accessToken, {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });

      // user data
      Cookies.set("user", JSON.stringify(userData), {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });

      dispatch(setUserToken(accessToken));
      dispatch(setUser(userData));

      toast.success("Login Successfully 🎉");

      if (location?.state?.from) {
        navigate(location.state.from);
      } else {
        navigate("/");
      }
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message);
    },
  });

  const onSubmit = (data) => {
    // console.log(data);

    if (data.email && data.password) {
      loginUser(data);
    } else {
      toast.error("Please fill out all required fields");
    }
  };
  return (
    <div className="  w-full lg:max-w-[550px]  pt-30 min-h-[calc(100vh-86px)] lg:min-h-[calc(100vh-125px)] ">
      <h3 className="md:text-5xl text-3xl border-b-3 border-primary font-bold mb-6  pb-2 text-center sm:mb-6 ">
        Log In
      </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-1 sm:mb-2">
          {/* Email Input */}
          <div className="mb-4 relative">
            <label className=" ml-4 absolute bg-secondary -top-3 text-gray-500 text-sm ">
              Email
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              className={`w-full h-12  px-4 transition duration-200  border border-gray-400 rounded    ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-deep-purple-accent-400"
              }
            focus:outline-primary focus:shadow-outline`}
              name="email"
            />
          </div>

          {/* Password Input */}
          <div className="mb-4 relative">
            <label className=" ml-4 absolute bg-secondary -top-3 text-gray-500 text-sm ">
              Password
            </label>
            <input
              {...register("password", { required: true })}
              type={showPass ? "text" : "password"}
              className={`w-full h-12 placeholder:text-gray-400 px-4 transition duration-200  border border-gray-400 rounded    ${
                errors.password
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-deep-purple-accent-400"
              }
            focus:outline-primary focus:shadow-outline`}
              name="password"
            />

            <button
              type="button"
              onClick={() => {
                setShowPass(!showPass);
              }}
              className="btn btn-xs absolute top-3.5  right-6"
            >
              {showPass ? (
                <FaEyeSlash color="black" size={22} />
              ) : (
                <FaEye color="black" size={22} />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-12">
          <span className="flex gap-2 items-center">
            <Checkbox defaultChecked />{" "}
            <p className="text-gray-500 text-sm">Remember password</p>
          </span>

          <Link to="/auth/forgot-password">
            <p className=" text-sm cursor-pointer text-gray-500 hover:underline ">
              Forgot your password?
            </p>
          </Link>
        </div>

        <div className="mt-4  mb-4">
          <button
            disabled={isPending}
            type="submit"
            className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-300 cursor-pointer rounded hover:bg-primary/90  shadow-md bg-primary hover:bg-minor "
          >
            {isPending ? "Log In..." : "Log In"}
          </button>
        </div>
      </form>

      <p className="text-gray-500  text-sm flex justify-center">
        Don’t have an account?{" "}
        <Link to="/auth/create-account" className="font-bold ml-1">
          Sign Up
        </Link>
      </p>
    </div>
  );
}
