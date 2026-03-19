import React from 'react'

function ProductSkelentonCard() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-4 md:py-10 grid lg:grid-cols-2 gap-12 animate-pulse">
      {/* LEFT SIDE (IMAGE) */}
      <div>
        <div className="w-full">
          <div className="aspect-square md:aspect-4/3 lg:aspect-square overflow-hidden rounded-2xl bg-gray-300 min-h-[410px]"></div>
        </div>

        <div className="flex gap-4 mt-6 justify-center">
          {[1, 2, 3, 4].map((_, index) => (
            <div key={index} className="w-20 h-20 bg-gray-300 rounded-lg"></div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE (TEXT) */}
      <div className="lg:mt-[10%] space-y-4">
        {/* Brand */}
        <div className="h-4 w-24 bg-gray-300 rounded"></div>

        {/* Title */}
        <div className="h-8 w-3/4 bg-gray-300 rounded"></div>

        {/* Description */}
        <div className="space-y-2 mt-4">
          <div className="h-4 bg-gray-300 rounded"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6"></div>
          <div className="h-4 bg-gray-300 rounded w-2/3"></div>
        </div>

        {/* Price */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center gap-4">
            <div className="h-6 w-20 bg-gray-300 rounded"></div>
            <div className="h-5 w-10 bg-gray-300 rounded"></div>
          </div>
          <div className="h-4 w-16 bg-gray-300 rounded"></div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col lg:flex-row gap-4">
          <div className="h-12 w-40 bg-gray-300 rounded-xl"></div>
          <div className="h-12 flex-1 bg-gray-300 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
}

export default ProductSkelentonCard