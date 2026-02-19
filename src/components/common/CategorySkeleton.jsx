import React from 'react'

export default function CategorySkeleton() {
  return (
    <div className="relative 2xl:w-60 md:w-50 md:h-50 2xl:h-60 w-35 h-35 rounded-lg overflow-hidden shadow-md bg-gray-200 animate-pulse">
      <div className="absolute inset-0 bg-gray-300" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-5 bg-gray-400 rounded" />
      </div>
    </div>
  );
}
