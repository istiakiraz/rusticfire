import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import PrimaryBtn from "../../components/common/PrimaryBtn";

export default function AccountSettingsPage() {
  return (
    <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Account Settings
          </h1>
        </header>

        <div className=" mx-auto ">
          <form className="lg:space-y-3 flex flex-col md:grid md:grid-cols-2 gap-2 md:gap-5">
            {/* first name */}
            <div>
              <label className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                First Name{" "}
                <p className="text-xs text-gray-500 mt-1">Required</p>
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            {/* last name */}
            <div>
              <label className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                Last Name <p className="text-xs text-gray-500 mt-1">Required</p>
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            {/* phone name  */}
            <div>
              <label className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                Phone Number{" "}
                <p className="text-xs text-gray-500 mt-1">Required</p>
              </label>
              <input
                type="tel"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            {/* company name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* email address */}
            <div>
              <label className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                Email Address{" "}
                <p className="text-xs text-gray-500 mt-1">Required</p>
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            {/* password */}
            <div>
              <label className="justify-between flex text-sm font-medium text-gray-700 mb-2">
                Password <p className="text-xs text-gray-500 mt-1">Required</p>
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            {/* submit btn */}
            <div className="pt-4 col-span-2">
              <PrimaryBtn
                type="submit"
                text="Submit"
                className="text-white w-full"
              />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
