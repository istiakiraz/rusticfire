import React from "react";
import { Link } from "react-router";
import KeySvg from "../../components/Svg/KeySvg";

export default function Success() {
  return (
    <div className=" w-full lg:max-w-[550px] pt-30 min-h-[calc(100vh-86px)] lg:min-h-[calc(100vh-125px)] ">
      <span className="flex justify-center mb-6">
        {" "}
        <KeySvg />
      </span>
      <p className="font-bold text-3xl md:text-5xl border-b-3 md:pb-3 border-primary text-center mb-2 ">
       Password changed!
      </p>
      <p className="text-gray-500 leading-8 text-center mb-6 md:mb-12">
      You’ve Successfully Completed Your Password Reset!
      </p>

      <Link to='/auth' className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-300 cursor-pointer rounded hover:bg-primary/90   shadow-md bg-primary hover:bg-minor ">
       Log In Now
      </Link>

    </div>
  );
}
