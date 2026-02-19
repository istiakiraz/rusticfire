import React, { useState, useEffect } from "react";
import { ChevronDown, Minus, Check } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import ResetSvg from "../Svg/ResetSvg";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import PriceRange from "./PriceRange";
import { useDebounce } from "../../hooks/useDebounce";

export default function Filters({ filters, setFilters }) {
  const axiosPublic = useAxiosPublic();

  const [open, setOpen] = useState({
    price: true,
    category: true,
    brand: true,
    size: true,
    others: true,
  });

  // Local price range state
  const [localPriceRange, setLocalPriceRange] = useState([
    filters.price.min_price,
    filters.price.max_price,
  ]);

  // Debounce the price range for API calls
  const debouncedPriceRange = useDebounce(localPriceRange, 500);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["filters"],
    queryFn: async () => {
      const [brandsRes, productsCategoriesRes] = await Promise.all([
        axiosPublic.get("/filter/brand"),
        axiosPublic.get("/products/category"),
      ]);

      return {
        brands: brandsRes.data.data,
        productCategories: productsCategoriesRes.data.data,
      };
    },
  });

  // console.log(data);

  // update filters when debounced price range changes
  useEffect(() => {
    const [min, max] = debouncedPriceRange;
    setFilters((prev) => ({
      ...prev,
      price: {
        min_price: min,
        max_price: max,
      },
    }));
  }, [debouncedPriceRange, setFilters]);

  // handle price range changes
  const handlePriceRangeChange = (newRange) => {
    setLocalPriceRange(newRange);
  };

  const toggle = (key) => setOpen({ ...open, [key]: !open[key] });

  const handleCheck = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }));
  };

  const handleReset = () => {
    setFilters({
      price: { min_price: 0, max_price: 1000000 },
      category: [],
      brand: [],
      size: [],
      others: [],
      page: 1,
    });
    setLocalPriceRange([0, 1000000]);
  };

  // Sync localPriceRange with filters when they change externally
  useEffect(() => {
    setLocalPriceRange([filters.price.min_price, filters.price.max_price]);
  }, [filters.price.min_price, filters.price.max_price]);

  // change it also
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.</p>;
  return (
    <aside className="p-4 ">
      {/* Header */}
      <div className="flex justify-between border-b border-gray-400 pb-2 items-center mb-4">
        <h2 className="font-semibold text-lg">Filters</h2>
        <button
          className="text-sm flex items-end cursor-pointer gap-1 text-gray-600 hover:text-gray-900 transition"
          onClick={handleReset}
        >
          <ResetSvg /> Reset
        </button>
      </div>

      {/* Price Filter with debounced updates */}
      <PriceRange
        value={localPriceRange}
        onChange={handlePriceRangeChange}
        min={0}
        max={1000000}
      />

      {/* category  */}
      <FilterSectionCheckbox
        title="Fireplaces"
        open={open.category}
        toggle={() => toggle("category")}
        items={data.productCategories.map((cat) => ({
          label: cat.name,
          value: cat.slug,
        }))}
        selected={filters.category}
        onCheck={(value) => handleCheck("category", value)}
        color="#eca77d"
      />

      {/* brands */}
      <FilterSectionCheckbox
        title="Brands"
        open={open.brand}
        toggle={() => toggle("brand")}
        items={data.brands.map((b) => ({
          label: b.brand,
          value: b.brand,
        }))}
        selected={filters.brand}
        onCheck={(value) => handleCheck("brand", value)}
        color="#ff6b00"
      />

      {/* size */}
      {/* <FilterSectionCheckbox
        title="Size"
        open={open.size}
        toggle={() => toggle("size")}
        items={["0-20", "20-30", "30-40", "40-60", "60+"]}
        selected={filters.size}
        onCheck={(value) => handleCheck("size", value)}
        color="#ff6b00"
      /> */}

      {/* others */}
      {/* <FilterSectionCheckbox
        title="Others"
        open={open.others}
        toggle={() => toggle("others")}
        items={["Free Shipping", "In Stock"]}
        selected={filters.others}
        onCheck={(value) => handleCheck("others", value)}
        color="#ff6b00"
      /> */}
    </aside>
  );
}

// checkbox Section

function FilterSectionCheckbox({
  title,
  open,
  toggle,
  items,
  selected,
  onCheck,
  color,
}) {
  
  return (
    <div className="mb-4">
      <div
        className="flex justify-between border-b border-gray-400 pb-3 cursor-pointer"
        onClick={toggle}
      >
        <h3 className="font-medium">{title}</h3>
        {open ? <Minus size={15} /> : <ChevronDown size={15} />}
      </div>

      {open && (
        <div className="mt-2 space-y-2">
          {items.map((item, i) => (
            <label
              key={i}
              className="flex items-center gap-2 text-sm cursor-pointer"
            >
              <Checkbox
                checked={selected.includes(item.value)} // <-- slug দিয়ে check
                onCheckedChange={() => onCheck(item.value)} // <-- slug পাঠাচ্ছি
                className="h-4 w-4 border-gray-300 rounded"
                style={{ accentColor: color }}
              >
                <Check className="h-3 w-3 text-white" />
              </Checkbox>
              {item.label} {/* UI-তে name দেখাবে */}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
