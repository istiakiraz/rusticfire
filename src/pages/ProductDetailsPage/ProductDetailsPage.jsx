import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import ProductDetails from "../../components/ProductDetailsComponents/ProductDetails";
import { useParams } from "react-router";
import ProductReviews from "../../components/ProductDetailsComponents/ProductReviews";
import AddOns from "../../components/ProductDetailsComponents/AddOns";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import ProductDetailsSkeleton from "../../components/common/ProductDetailsSkeleton";

export default function ProductDetailsPage() {
  const axiosPublic = useAxiosPublic();

  const slug = useParams();
  const productSlug = slug.slug;

  // fetch product details data
  const { data, isLoading } = useQuery({
    queryKey: ["product-details", productSlug],
    queryFn: async () => {
      const res = await axiosPublic.get(`/products/detail/${productSlug}`);
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <>
        <ProductDetailsSkeleton/>
      </>
    );
  }

  const product = data.data;


  return (
    <section className="w-11/12 2xl:w-9/12 py-8 md:py-12 mx-auto">
      <Breadcrumb />

      <div className="py-10 flex flex-col lg:flex-row items-start gap-5 ">
        {/* product details : left side */}
        <div className="flex-1">
          <ProductDetails product={product} />
          <ProductReviews product={product} />
        </div>

        {/* add-ons details : right side */}
        <div className="flex-1 hidden xl:block">
          <AddOns productSlug={productSlug} product={product} />
        </div>
      </div>
    </section>
  );
}
