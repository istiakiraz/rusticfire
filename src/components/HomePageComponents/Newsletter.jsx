import React from "react";
import PrimaryBtn from "../common/PrimaryBtn";

export default function Newsletter() {
  return (
    <section className="bg-gray-800">
      <div className="2xl:w-9/12 mx-auto w-11/12 py-24 flex flex-col items-center justify-center ">
        <h2 className="md:text-5xl text-3xl text-center playfair-font text-white">
          Stay Warm & Informed
        </h2>
        <p className="text-gray-500 md:w-9/12 lg:w-5/12 my-4 md:leading-8 text-center">
          Subscribe to receive exclusive offers, design inspiration, and expert
          tips delivered to your inbox
        </p>

        <div className="flex flex-col md:flex-row items-center mt-2 gap-4">
          <input
            placeholder="Enter your email address"
            className="md:w-96 h-13 rounded-full text-gray-50 px-6 shadow-[inset_3px_4px_21px_0px_rgba(0,0,0,0.5),inset_-2px_-2px_5px_0px_rgba(255,255,255,0.5)] focus:outline-none py-6 focus:ring-2 focus:ring-primary"
            type="text"
            name=""
            id=""
          />
          <PrimaryBtn
            text="Subscribe Now"
            className="text-white  rounded-full"
          />
        </div>

        <p className="text-gray-500 text-center my-3 text-sm">
          Join 10,000+ subscribers. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
