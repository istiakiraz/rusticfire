import { useState } from "react";
import { motion } from "framer-motion";
import ButtonCartSvg from "../Svg/ButtonCartSvg";
import { useNavigate } from "react-router";
import HeartSvg from "../Svg/HeartSvg";
import useAddtoWishlist from "../../hooks/wishlist/useAddtoWishlist";
import { CheckCheck } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export default function ProductCard({ product }) {
  // Navigation
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Selected Image
  const [selectedImage, setSelectedImage] = useState(
    product?.gallery?.[0]?.file_url
  );

  // Navigate to details page
  const handleParentClick = (slug) => {
    navigate(`/all-products/${slug}`);
  };

  // Add to Wishlist Hook
  const { mutate: addToWishlist, isPending: isWishlistPending } =
    useAddtoWishlist({
      onSuccess: (res) => {
        toast.success("Added to wishlist");
        queryClient.invalidateQueries(["featured-products"]);
      },
      onError: (err) => {
        toast.error("Failed to add to wishlist");
        console.error("Wishlist error:", err);
      },
    });

  // Add to Wishlist Handler
  const handleAddToWishlist = (e) => {
    e.stopPropagation();

    if (isWishlistPending) return;

    const formData = new FormData();
    formData.append("product_slug", product?.slug);

    addToWishlist(formData);
  };

  return (
    <div
      onClick={() => handleParentClick(product?.slug)}
      className="bg-white rounded-2xl shadow-md border cursor-pointer border-gray-200 overflow-hidden transition hover:shadow-lg"
    >
      {/* Image Section */}
      <div className="relative">
        <motion.img
          key={selectedImage}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          src={selectedImage}
          alt={product?.name}
          className="w-full h-52 object-cover"
        />

        {/* Wishlist Button */}
        {product?.is_wishlist ? (
          <div
            title="Already added to wishlist"
            onClick={(e) => {
              e.stopPropagation();
              toast(`${product?.name} is already added to wishlist`);
            }}
            className="absolute top-5 right-5 p-2.5 rounded-full font-semibold bg-white text-primary cursor-default"
          >
            <CheckCheck />
          </div>
        ) : (
          <div
            onClick={handleAddToWishlist}
            className={`absolute top-5 right-5 p-2.5 rounded-full font-semibold bg-primary text-white transition duration-300 ease-in-out ${
              isWishlistPending
                ? "animate-pulse cursor-wait"
                : "hover:scale-105"
            }`}
          >
            <HeartSvg />
          </div>
        )}
      </div>

      {/* Thumbnail Selector */}
      <div className="flex justify-center gap-2 p-3">
        {product?.gallery?.map((img, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(img?.file_url);
            }}
            className={`w-24 h-14 rounded-md overflow-hidden p-px border-2 transition ${
              selectedImage === img?.file_url
                ? "border-primary"
                : "border-transparent opacity-60"
            }`}
          >
            <img
              src={img?.file_url}
              alt={product?.name}
              className="w-full h-full object-cover rounded-sm"
            />
          </button>
        ))}
      </div>

      {/* Product Info */}
      <div className="px-4 pb-5">
        <h3 className="font-semibold text-lg line-clamp-1">{product?.name}</h3>

        <p className="text-gray-500 text-sm mt-1 line-clamp-1">
          {product?.short_description}
        </p>

        <p className="text-primary text-xl font-bold mt-3">
          ${product?.price?.toLocaleString()}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={(e) => e.stopPropagation()}
            className="flex-1 border-2 flex items-center justify-center gap-2
              border-gray-400 hover:bg-primary hover:text-white
              hover:border-transparent transition py-2 rounded-lg text-sm font-medium"
          >
            <ButtonCartSvg />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
