import ProductCard from "./ProductCard";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import FeatureProductCardSkeleton from "../common/FeatureProductCardSkeleton";

export default function FeaturedHitProducts() {
  const axiosPublic = useAxiosPublic();

  // Feature Data Hook
  const { data: featureProducts, isLoading: isFeatureProductLoading } =
    useQuery({
      queryKey: ["featured-products"],
      queryFn: async () => {
        const res = await axiosPublic.get("/products/featured");
        return res?.data;
      },
    });

  // All Feature Product
  const products = featureProducts?.data;

  return (
    <div className="bg-secondary py-12 2xl:w-9/12  mx-auto w-11/12 ">
      {/* Section Title */}
      <div className="flex flex-col items-center md:mb-12 mb-6 justify-center">
        <h2 className="md:text-5xl text-3xl font-bold md:pb-3  border-b-3  w-fit border-primary">
          Featured Products
        </h2>
        <p className="text-gray-500 py-2">
          Trending products that may interest you
        </p>
      </div>

      {/* Products Card */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
        {isFeatureProductLoading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <FeatureProductCardSkeleton key={i} />
          ))
        ) : products?.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 font-medium">
            No featured products available
          </p>
        ) : (
          products?.map((product) => (
            <ProductCard key={product?.slug} product={product} />
          ))
        )}
      </div>
    </div>
  );
}