import React from "react";
import { Link } from "react-router";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import EmailSvg from "../../components/Svg/EmailSvg";

export default function CheckEmail() {
  return (
    <div className=" w-full lg:max-w-[550px] pt-10 min-h-[calc(100vh-86px)]  lg:min-h-[calc(100vh-125px)] ">
      <span className="flex justify-center md:mb-6">
        {" "}
        <EmailSvg />
      </span>
      <p className="font-bold md:text-5xl text-3xl border-b-3 pb-3 border-primary text-center mb-2 ">
        Check your email!
      </p>
      <p className="text-gray-500 md:leading-8 text-center mb-12">
        Thanks! An email was sent that will ask you to click on a link to verify
        that you own this account. If you don’t get the email. please contact
        support@unitedfireplaces.com
      </p>

      <Link
        to="/auth/reset-password"
        className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-300 cursor-pointer rounded hover:bg-primary/90   shadow-md bg-primary hover:bg-minor "
      >
        Open email inbox
      </Link>

      <div className=" mt-4 flex justify-center cursor-pointer text-gray-600 gap-2  ">
        <Link
          className="flex gap-1 group items-center hover:underline "
          to="/auth/forgot-password"
        >
          <MdOutlineKeyboardArrowLeft
            className="group-hover:-translate-x-1 duration-300 ease-in-out"
            size={22}
          />{" "}
          Resend email
        </Link>
      </div>
    </div>
  );
}
