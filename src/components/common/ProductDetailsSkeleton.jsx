import React from "react";
import Skeleton from "react-loading-skeleton";

export default function ProductDetailsSkeleton() {
  return (
    <section className=" min-h-screen py-10 animate-pulse">
      <div className="w-11/12 2xl:w-9/12 mx-auto">

        {/* Breadcrumb */}
        <div className="h-4 w-48 bg-gray-200 rounded mb-6" />

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT: Images + Description */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="h-[420px] bg-gray-200 rounded-2xl" />

            {/* Thumbnail */}
            <div className="h-16 w-24 bg-gray-200 rounded-md mx-auto" />

            {/* Description */}
            <div className="space-y-4 mt-8">
              <div className="h-5 w-32 bg-gray-200 rounded-md" />
              <div className="h-4 w-full bg-gray-200 rounded-md" />
              <div className="h-4 w-5/6 bg-gray-200 rounded-md" />
              <div className="h-4 w-2/3 bg-gray-200 rounded-md" />
            </div>

            {/* Features */}
            <div className="space-y-3">
              <div className="h-5 w-24 bg-gray-200 rounded-md" />
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-4 w-3/4 bg-gray-200 rounded-md" />
              ))}
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="bg-white rounded-2xl p-6 space-y-6 shadow-sm">
            {/* Title */}
            <div className="h-7 w-2/3 bg-gray-200 rounded-md" />

            {/* Subtitle */}
            <div className="h-4 w-1/2 bg-gray-200 rounded-md" />

            {/* Price */}
            <div className="h-6 w-32 bg-gray-200 rounded-md" />

            {/* Rating */}
            <div className="h-4 w-40 bg-gray-200 rounded-md" />

            {/* Options */}
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-14 w-full bg-gray-200 rounded-xl"
              />
            ))}

            {/* Quantity */}
            <div className="h-10 w-32 bg-gray-200 rounded-md" />

            {/* Add to Cart */}
            <div className="h-12 w-full bg-gray-200 rounded-xl" />

            {/* Info List */}
            <div className="space-y-3 pt-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-4 w-3/4 bg-gray-200 rounded-md" />
              ))}
            </div>

            {/* Policy Accordions */}
            <div className="space-y-4 pt-4">
              <div className="h-14 w-full bg-gray-200 rounded-xl" />
              <div className="h-14 w-full bg-gray-200 rounded-xl" />
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 space-y-6">
          <div className="h-6 w-48 bg-gray-200 rounded-md" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-32 bg-gray-200 rounded-xl" />
            <div className="h-32 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
