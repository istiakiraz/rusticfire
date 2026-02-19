import React, { useEffect, useState } from "react";
import Products from "../../components/AllProductsComponents/Products";
import Breadcrumb from "../../components/common/Breadcrumb";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import AllProductsSkeleton from "../../components/common/AllProductsSkeleton";
import { useLocation } from "react-router";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

export default function AllProductsPage() {
  const location = useLocation();
  const categoryFromNav = location?.state?.category;
  const [filters, setFilters] = useState({
    price: { min_price: 0, max_price: 1000000 },
    category: [],
    brand: [],
    size: [],
    others: [],
    page: 1,
  });
  const axiosPublic = useAxiosPublic();

  // fetch feature data
  // console.log(filters);

  useEffect(() => {
    if (categoryFromNav) {
      setFilters((prev) => ({
        ...prev,
        category: [categoryFromNav],
      }));
    }
  }, [categoryFromNav]);

  const { data: products, isLoading } = useQuery({
    queryKey: ["all-products", filters],
    queryFn: async () => {
      const formData = new FormData();

      // brand
      filters?.brand?.map((item, index) => {
        formData.append(`brand[${index}]`, item);
      });

      // category
      filters?.category?.map((item, index) => {
        formData.append(`category_slug[${index}]`, item);
      });

      // price
      formData.append("min_price", filters.price.min_price);
      formData.append("max_price", filters.price.max_price);

      // Pagination
      formData.append("page", filters.page);

      const res = await axiosPublic.post(`/filter`, formData);

      return res.data;
    },
  });

  // all  products
  const allProducts = products?.data;

  // console.log(products?.meta);

  if (isLoading) {
    return (
      <>
        <AllProductsSkeleton />
      </>
    );
  }

  return (
    <section className="2xl:w-9/12 w-11/12 py-8 md:py-12 mx-auto">
      <Breadcrumb />
      <div className="flex items-center mt-8 lg:mt-3 flex-col ">
        <h1 className="md:text-5xl text-3xl md:pb-3 border-b-3  w-fit border-primary font-bold ">
          All Products
        </h1>
        <p className="text-center lg:w-4/12 mx-auto my-4 text-gray-500">
          Premium fireplaces for a warm, elegant sanctuary
        </p>

        {/* all product card */}

        <Products
          setFilters={setFilters}
          filters={filters}
          allProducts={allProducts}
          isLoading={isLoading}
        />

        {/* Pagination */}

        <div className="flex justify-center mt-8 gap-2">

  {/* Prev */}
  <button
    disabled={filters.page === 1}
    onClick={() =>
      setFilters(prev => ({ ...prev, page: prev.page - 1 }))
    }
    className="cursor-pointer disabled:opacity-50"
  >
    <MdKeyboardArrowLeft size={26} />
  </button>

  {/* Page Numbers */}
  {[...Array(products?.meta?.last_page)].map((_, idx) => (
    <button
      key={idx}
      onClick={() =>
        setFilters(prev => ({ ...prev, page: idx + 1 }))
      }
      className={`p-1 text-xl cursor-pointer px-3 ${
        filters.page === idx + 1 ? "bg-primary/50 rounded-full" : ""
      }`}
    >
      {idx + 1}
    </button>
  ))}

  {/* Next */}
  <button
    disabled={filters.page === products?.meta?.last_page}
    onClick={() =>
      setFilters(prev => ({ ...prev, page: prev.page + 1 }))
    }
    className="cursor-pointer disabled:opacity-50"
  >
    <MdKeyboardArrowRight size={26} />
  </button>

</div>

      </div>
    </section>
  );
}
