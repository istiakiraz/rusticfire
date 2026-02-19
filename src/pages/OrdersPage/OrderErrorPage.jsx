import React from "react";
import errorImg from "../../assets/Img/errorTransactionFail.jpg";
import { Link } from "react-router";

export default function OrderErrorPage() {
  return (
    <div className="my-10">
      <div className=" mx-4 rounded-2xl border-2 w-90 h-72 lg:h-96  lg:w-[600px] md:mx-auto border-primary ">
        <img
          className="w-full rounded-2xl object-cover h-full"
          src={errorImg}
          alt="error img "
        />
      </div>

      <div className="my-4" >
        <h2 className=" text-2xl lg:text-4xl text-center uppercase my-4 text-primary font-extrabold">
          Transaction FAILED!
        </h2>

        <p className="text-center">
          PLEASE TRY AGAIN OR
          <Link className="text-primary underline" to="/contact-us" > CONTACT SUPPORT.</Link>
        </p>
      </div>
    </div>
  );
}
