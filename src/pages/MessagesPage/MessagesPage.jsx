import React from "react";

import { AiFillExclamationCircle } from "react-icons/ai";
import Breadcrumb from "../../components/common/Breadcrumb";

export default function MessagesPage() {
  return (
    <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Massages
          </h1>
        </header>

        <p className="border-b-2 md:pb-3 pb-1 text-sm md:text-base border-gray-400" >No Massages</p>

        <div className="bg-gray-300 rounded-md py-3 gap-1 text-sm md:text-base flex w-fit mx-auto items-center my-20 justify-center px-4">
          <AiFillExclamationCircle size={24} /> You haven't placed any orders with us.
          When you do, their status will appear on this page.
        </div>
      </div>
    </section>
  );
}
