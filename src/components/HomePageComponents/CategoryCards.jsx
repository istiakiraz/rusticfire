import React from "react";
import { Link } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import CategorySkeleton from "../common/CategorySkeleton";


export default function CategoryCards() {
  const axiosPublic = useAxiosPublic();

  const { data: categoryData, isLoading } = useQuery({
    queryKey: ["category"],
    queryFn: async () => {
      const res = await axiosPublic.get("/products/category");
      return res.data.data;
    },
  });

  return (
  <motion.div
    initial={{ y: 100, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      type: "spring",
      stiffness: 100,
      damping: 13,
      duration: 0.8,
    }}
    className="flex flex-wrap gap-4 w-11/12 mx-auto justify-center items-center pt-10 md:pt-0 md:-mt-55 lg:-mt-40 2xl:-mt-50 md:pb-10"
  >
    {isLoading
      ? Array.from({ length: 5 }).map((_, i) => <CategorySkeleton key={i} />)
      : categoryData?.slice(0, 5).map((cat, idx) => (
          <Link
            to="/all-products"
            state={{ category: cat.slug }}
            key={idx}
            className="relative 2xl:w-60 md:w-50 md:h-50 2xl:h-60 w-35 h-35 rounded-lg inline-flex overflow-hidden shadow-md group cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundImage: `url(${cat.image})` }}
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white group-hover:bg-primary/70 duration-300 ease-in-out px-3 py-2 rounded font-semibold lg:text-lg text-center">
                {cat.name}
              </h3>
            </div>
          </Link>
        ))}
  </motion.div>
);
}
