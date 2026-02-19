import React from "react";
import CartContent from "../../components/CartPageComponents/CartContent";
import Breadcrumb from "../../components/common/Breadcrumb";

export default function CartPage() {
  return (
    <div className="2xl:w-9/12 w-11/12 mx-auto py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-8 md:mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Cart
          </h1>
        </header>

        <CartContent />
      </div>
    </div>
  );
}
