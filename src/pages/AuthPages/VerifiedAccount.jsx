import React from "react";
import { Link } from "react-router";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import EmailSvg from "../../components/Svg/EmailSvg";
import KeySvg from "../../components/Svg/KeySvg";
import LetterSvg from "../../components/Svg/LetterSvg";

export default function VerifiedAccount() {
  return (
    <div className=" w-full lg:max-w-[550px] pt-10 min-h-[calc(100vh-86px)] lg:min-h-[calc(100vh-125px)] ">
      <span className="flex justify-center md:mb-6">
        {" "}
       <LetterSvg/>
      </span>
      <p className="font-bold text-3xl md:text-5xl border-b-3 pb-3 border-primary text-center mb-2 ">
     Your Account Has Been Verified
      </p>
      <p className="text-gray-500 leading-8 text-center mb-6 md:mb-12">
      Your profile is now active you can continue to shopping
      </p>

      <Link to='/' className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-300 cursor-pointer rounded hover:bg-primary/90   shadow-md bg-primary hover:bg-minor ">
      Continue
      </Link>

    </div>
  );
}
