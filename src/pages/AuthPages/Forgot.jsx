import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import ForgotSvg from "../../components/Svg/ForgotSvg";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

export default function Forgot() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    // console.log(data);

    if (data.email) {
      navigate("/auth/check-email", {
        state: { email: data.email },
      });
    }
  };

  return (
    <div className=" w-full lg:max-w-[550px] pt-10  min-h-[calc(100vh-86px)] lg:min-h-[calc(100vh-125px)] ">
      <span className="flex justify-center md:mb-6">
        {" "}
        <ForgotSvg />
      </span>
      <p className="font-bold text-3xl md:text-5xl border-b-3 pb-3 border-primary text-center mb-2 ">
        Forgot your password?
      </p>
      <p className="text-gray-500 text-center mb-12">
        Enter your email so that we can send you password reset link
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-1 sm:mb-2">
          {/* email Input */}
          <div className=" relative">
            <label className=" ml-4 absolute bg-secondary -top-3 text-gray-500 text-sm ">
              Email
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              className={`w-full h-12 placeholder:text-gray-400 px-4 transition duration-200 mb-8  border border-gray-500 rounded    ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-deep-purple-accent-400"
              }
               focus:outline-primary focus:shadow-outline`}
              name="email"
            />
          </div>

          <div className="mb-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-300 cursor-pointer rounded hover:bg-primary/90  shadow-md bg-primary hover:bg-minor "
            >
              Send Email
            </button>
          </div>
        </div>

        <div className="link   flex justify-center cursor-pointer text-gray-600 gap-2  ">
          <Link
            className="flex gap-1 group items-center hover:underline "
            to="/auth/"
          >
            <MdOutlineKeyboardArrowLeft
              className="group-hover:-translate-x-1 duration-300 ease-in-out"
              size={22}
            />{" "}
            Back to Log in
          </Link>
        </div>
      </form>
    </div>
  );
}
