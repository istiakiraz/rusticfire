import React from 'react'

export default function PriceRange({ value, onChange, min = 0, max = 1000000 }) {
  const [minVal, maxVal] = value;
  const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

  return (
    <div className="w-full">
      <p className="font-medium my-3">Price Range</p>

      <div className="relative h-2 mt-4 mb-6">
        {/* background track */}
        <div className="absolute w-full h-2 bg-gray-200 rounded" />

        {/* active (orange) range */}
        <div
          className="absolute h-2 rounded bg-[#E46212]"
          style={{
            left: `${(minVal / max) * 100}%`,
            right: `${100 - (maxVal / max) * 100}%`,
          }}
        />

        {/* left thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={minVal}
          onChange={(e) =>
            onChange([Math.min(Number(e.target.value), maxVal - 1), maxVal])
          }
          className="thumb-thumb"
        />

        {/* right thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={maxVal}
          onChange={(e) =>
            onChange([minVal, Math.max(Number(e.target.value), minVal + 1)])
          }
          className="thumb-thumb"
        />
      </div>

      {/* inputs below */}
      <div className="grid mb-4 grid-cols-2 gap-3">
        <input
  type="number"
  className="border px-3 py-1 rounded"
  value={minVal}
  max={max}
  onChange={(e) =>
    onChange([
      clamp(Number(e.target.value), 0, maxVal - 1),
      maxVal,
    ])
  }
/>

<input
  type="number"
  value={maxVal}
  max={max}
  className="border px-3 py-1 rounded"
  onChange={(e) =>
    onChange([
      minVal,
      clamp(Number(e.target.value), minVal + 1, max),
    ])
  }
/>
      </div>
    </div>
  );
}