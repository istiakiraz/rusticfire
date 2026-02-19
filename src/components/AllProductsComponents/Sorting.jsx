import React from "react";

export default function Sorting({ sort, setSort }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const options = [
    { label: "Sort By", value: "" },
    { label: "Price: Low → High", value: "low-high" },
    { label: "Price: High → Low", value: "high-low" },
    { label: "Title: A → Z", value: "a-z" },
    { label: "Title: Z → A", value: "z-a" },
  ];

  const selectedLabel =
    options.find((opt) => opt.value === sort)?.label || "Sort By";

  const handleSelect = (value) => {
    setSort(value);
    setIsOpen(false);
  };

  return (
    <div className="flex justify-end mb-4">
      <div className="flex flex-col w-36 md:w-48 text-sm relative">
        {/* Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left px-4 pr-2 py-2 border rounded bg-white text-gray-800 border-gray-300 shadow-sm hover:bg-gray-50"
        >
          <span>{selectedLabel}</span>

          <svg
            className={`w-5 h-5 inline float-right transition-transform duration-200 ${
              isOpen ? "rotate-0" : "-rotate-90"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#6B7280"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Dropdown Items */}
        {isOpen && (
          <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded shadow-md mt-1 py-2">
            {options.map((item) => (
              <li
                key={item.value}
                onClick={() => handleSelect(item.value)}
                className="px-4 py-2 hover:bg-primary hover:text-white cursor-pointer"
              >
                {item.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
