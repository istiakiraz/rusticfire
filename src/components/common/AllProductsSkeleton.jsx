import React from "react";
import Skeleton from "react-loading-skeleton";

export default function AllProductsSkeleton() {
  return (
    <section className=" min-h-screen py-10 animate-pulse">
      <div className="2xl:w-9/12 w-11/12 mx-auto flex gap-6">

        {/* Filters (Desktop only) */}
        <aside className="hidden mt-30 lg:block w-[260px] space-y-6">
          <div className="h-6 bg-gray-200 rounded-md" />
          <div className="h-10 bg-gray-200 rounded-md" />

          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-4 w-4 bg-gray-200 rounded-sm" />
              <div className="h-4 w-32 bg-gray-200 rounded-md" />
            </div>
          ))}
        </aside>

        {/* Products */}
        <div className="flex-1">
          {/* Page title */}
          <div className="text-center mb-10 space-y-3">
            <div className="h-9 w-60 bg-gray-200 rounded-md mx-auto" />
            <div className="h-4 w-80 bg-gray-200 rounded-md mx-auto" />
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-2 2xl:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow p-4 space-y-4"
              >
                {/* Main image */}
                <div className="h-[220px] bg-gray-200 rounded-xl" />

                {/* Thumbnail */}
                <div className="h-14 w-20 bg-gray-200 rounded-md mx-auto" />

                {/* Title */}
                <div className="h-4 w-2/3 bg-gray-200 rounded-md" />

                {/* Description */}
                <div className="h-3 w-4/5 bg-gray-200 rounded-md" />

                {/* Price */}
                <div className="h-5 w-24 bg-gray-200 rounded-md" />

                {/* Button */}
                <div className="h-11 bg-gray-200 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
