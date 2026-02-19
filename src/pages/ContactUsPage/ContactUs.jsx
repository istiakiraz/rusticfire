import React from "react";
import { useForm } from "react-hook-form";
import {
  FaStore,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Breadcrumb from "../../components/common/Breadcrumb";
import { toast } from "sonner";

const contactData = {
  title: "Contact Information",
  subtitle: "Store Information",
  storeName: "Rustic Fire",
  phone: "(844) 778-2347",
  hours: "Mon–Fri, 9 AM – 5 AM EST",
  email: "support@unitedfireplaces.com",
  address:
    "2810 N Church ST #797810, Wilmington, Delaware, 19802, United States",
  description: {
    paragraph1:
      "At Rustic Fire, your comfort and satisfaction mean everything to us. Whether you’re exploring new fireplaces, upgrading your backyard, or just need honest advice, our friendly team is always ready to help. We don’t believe in scripted replies or pushy sales—just real people who listen, care, and make sure you get the perfect fit for your home.",
    paragraph2:
      "Call: (844) 778-2347 (Mon–Fri, 9 AM–5 PM EST)\nEmail: support@unitedfireplaces.com | Live Chat: Unitedfireplaces.com",
    paragraph3:
      "Every email and chat is answered within 24 hours—because when you reach out, we make it personal. At Rustic Fire, great service isn’t just a policy—it’s part of who we are.",
  },
};

export default function ContactUs() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    toast.success("Form submitted successfully!");

    reset();
  };

  return (
    <div className="2xl:w-9/12 w-11/12 mx-auto py-8 md:py-12 text-gray-700 ">
      <Breadcrumb />

      <header className="flex items-center flex-col mb-8 mt-6 md:mb-10">
        <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
          Contact Us
        </h1>
      </header>

      <div className="grid lg:grid-cols-2 gap-10 ">
        {/* left content */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">
            {contactData.title}
          </h2>

          <p className="text-gray-500 mb-4">{contactData.subtitle}</p>

          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <FaStore className=" mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Store Name:</span>{" "}
                {contactData.storeName}
              </p>
            </li>

            <li className="flex items-start gap-3">
              <FaPhoneAlt className=" mt-1" />
              <p className="flex gap-1 text-sm md:text-base ">
                <span className="font-semibold">Phone:</span>{" "}
                {contactData.phone}
                <span className=" text-gray-500">({contactData.hours})</span>
              </p>
            </li>

            <li className="flex items-start gap-3">
              <FaEnvelope className=" mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href={`mailto:${contactData.email}`}
                  className=" hover:underline hover:text-primary duration-300"
                >
                  {contactData.email}
                </a>
              </p>
            </li>

            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className=" mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold ">Address:</span>{" "}
                {contactData.address}
              </p>
            </li>
          </ul>
        </div>

        {/* right side content */}
        <div className="text-gray-600 *:text-sm *:md:text-base leading-relaxed">
          <p className="mb-4 whitespace-pre-line">
            {contactData.description.paragraph1}
          </p>
          <p className="mb-4 whitespace-pre-line">
            {contactData.description.paragraph2}
          </p>
          <p className="whitespace-pre-line">
            {contactData.description.paragraph3}
          </p>
        </div>
      </div>

      {/* form  */}
      <div className="mt-12">
        <h3 className="text-lg font-semibold  text-gray-800 mb-6">
          Please fill out the form below if you need assistance
        </h3>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="  gap-6 flex-col lg:flex-row flex justify-between"
        >
          {/* Comments / Questions */}
          <div className="flex-1">
            <label className="font-medium flex justify-between items-center text-gray-700">
              Comments / Questions <span className="text-sm">Required</span>
            </label>
            <textarea
              {...register("message", { required: true })}
              className={`w-full mt-2 border border-gray-600 rounded-md p-3 focus:outline-none h-64 focus:ring-2 focus:ring-primary resize-none `}
              rows="4"
            ></textarea>
          </div>

          <div className="grid md:grid-cols-2 flex-1 gap-6">
            {/* Full Name */}
            <div>
              <label className="font-medium text-gray-700">Full Name</label>
              <input
                {...register("name")}
                className="w-full mt-2 border  rounded border-gray-600 p-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="font-medium text-gray-700">Phone Number</label>
              <input
                {...register("phone")}
                className="w-full mt-2 border border-gray-600  p-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-medium flex justify-between items-center text-gray-700">
                Email Address <span className="text-sm">Required</span>
              </label>
              <input
                type="email"
                {...register("email", { required: true })}
                className={`w-full mt-2 border  rounded border-gray-600 p-3 focus:outline-none focus:ring-2 focus:ring-primary `}
              />
            </div>

            {/* Order Number */}
            <div>
              <label className="font-medium text-gray-700">Order Number</label>
              <input
                {...register("order")}
                className="w-full mt-2 border border-gray-600 rounded p-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="font-medium text-gray-700">Company Name</label>
              <input
                {...register("company")}
                className="w-full mt-2 border border-gray-600 rounded p-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* RMA Number */}
            <div>
              <label className="font-medium text-gray-700">RMA Number</label>
              <input
                {...register("rma")}
                className="w-full mt-2 border border-gray-600 rounded p-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="bg-primary text-white px-10 py-3 cursor-pointer  rounded font-semibold hover:bg-primary/90 transition-all"
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
