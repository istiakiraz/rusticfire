import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { AiFillExclamationCircle } from "react-icons/ai";

export default function ReturnsPage() {
  return (
    <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Returns
          </h1>
        </header>

        <div className="bg-gray-300 gap-2 rounded-md py-3 flex w-fit text-sm md:text-base mx-auto items-center my-20 justify-center px-4">
          <AiFillExclamationCircle size={20} /> You haven't placed any orders
          with us. When you do, their status will appear on this page.
        </div>
      </div>
    </section>
  );
}
