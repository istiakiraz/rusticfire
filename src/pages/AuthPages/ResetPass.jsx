import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import ResetPassSvg from "../../components/Svg/ResetPassSvg";

export default function ResetPass() {
  const [showPass, setShowPass] = useState(false);
  const [showPass1, setShowPass1] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    // console.log(data);

    if (data.password1 == data.password2) {
      navigate("/auth/success");
    } else {
      toast.error("Password are not same");
    }
  };

  return (
    <div className=" w-full max-w-[550px] pt-10  min-h-[calc(100vh-86px)] lg:min-h-[calc(100vh-125px)]">
      <span className="flex justify-center md:mb-6">
        {" "}
        <ResetPassSvg />
      </span>
      <p className="font-bold md:text-5xl text-3xl border-b-3 pb-3 border-primary text-center mb-2 ">
        Reset password
      </p>
      <p className="text-gray-500 leading-8 text-center mb-8">
        Please kindly set your new password.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-1 sm:mb-2">
          {/* Password Input 1 */}
          <div className="mb-4 relative">
            <label className=" ml-4 absolute bg-secondary -top-3 text-gray-500 text-sm ">
              New Password
            </label>
            <input
              {...register("password1", { required: true })}
              type={showPass ? "text" : "password"}
              className={`w-full h-12 placeholder:text-gray-400 px-4 transition duration-200 border border-gray-400 rounded    ${
                errors.password1
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-deep-purple-accent-400"
              }
            focus:outline-primary focus:shadow-outline`}
              name="password1"
            />

            <button
              type="button"
              onClick={() => {
                setShowPass(!showPass);
              }}
              className="btn btn-xs absolute top-3.5 right-6"
            >
              {showPass ? <FaEyeSlash size={22} /> : <FaEye size={22} />}
            </button>
          </div>

          {/* input Password 2 */}
          <div className="mb-4 relative">
            <label className=" ml-4 absolute bg-secondary -top-3 text-gray-500 text-sm ">
              Re-enter password
            </label>
            <input
              {...register("password2", { required: true })}
              type={showPass1 ? "text" : "password"}
              className={`w-full h-12 placeholder:text-gray-400 px-4 transition duration-200  border border-gray-400 rounded    ${
                errors.password2
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-deep-purple-accent-400"
              }
            focus:outline-primary focus:shadow-outline`}
              name="password2"
            />

            <button
              type="button"
              onClick={() => {
                setShowPass1(!showPass1);
              }}
              className="btn btn-xs absolute top-3.5  right-6"
            >
              {showPass1 ? <FaEyeSlash size={22} /> : <FaEye size={22} />}
            </button>
          </div>
        </div>

        <div className="mt-4  sm:mb-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-300 cursor-pointer rounded hover:bg-primary/90  shadow-md bg-primary hover:bg-minor "
          >
            Reset Password
          </button>
        </div>
      </form>
    </div>
  );
}
