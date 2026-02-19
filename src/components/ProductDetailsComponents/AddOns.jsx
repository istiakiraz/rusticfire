import { useState } from "react";
import { FaCheck, FaStar } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import PrimaryBtn from "../common/PrimaryBtn";
import { Star } from "lucide-react";
import AddOnsAccordion, {
  ReturnPolicyAccordion,
  ShippingPolicyAccordion,
} from "./AddOnsAccordion";
import { useAddToCart } from "../../hooks/cart/cart.hook";
import Cookies from "js-cookie";
import { useLocation, useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { toast } from "sonner";

const highlights = [
  { id: 1, text: "In Stock - Ships in 1-2 Business Days" },
  { id: 2, text: "Best Price Guarantee" },
  { id: 3, text: "Free Shipping to Contiguous U.S" },
  { id: 4, text: "30 Day Return Policy" },
];

export default function AddOns({ product, productSlug }) {
  const { mutate: addToCart, isPending } = useAddToCart();

  const [quantity, setQuantity] = useState(1);
  const user = Cookies.get("user");
  const userData = user ? JSON.parse(user) : null;
  const navigate = useNavigate();
  const location = useLocation();
  const axiosSecure = useAxiosSecure();

  const queryClient = useQueryClient();

  // states
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [open, setOpen] = useState(false);

  const price = product?.pricing?.sale_price ?? product?.pricing?.price;
  // const firstImg = product?.gallery?.[0]?.file_url || product?.thumbnail;

  // product review
  const { mutate: review, isPending: loading } = useMutation({
    mutationKey: ["review"],
    mutationFn: async (data) => {
      const res = await axiosSecure.post("/review/store", data);
      return res?.data;
    },
    onSuccess: () => {
      toast.success("Review submitted!");
      setOpen(false);
      setRating(0);
      setComment("");

      queryClient.invalidateQueries({
        queryKey: ["product-details", productSlug],
      });
    },
  });

  // handle write a review
  const handleReviewAdd = () => {
    if (!rating || !comment.trim()) return;
    if (!product?.slug) return;

    // console.log(comment , rating)
    const formData = {
      product_slug: product.slug,
      rating: rating,
      comment: comment,
    };
    review(formData);
  };

  // Add to Cart
  const handleAddToCart = () => {
    if (!product?.slug) return;

    if (!userData) {
      navigate("/auth/log-in", {
        replace: true,
        state: { from: location.pathname },
      });
      return;
    }

    addToCart({
      product_slug: product.slug,
      quantity: quantity,
    });
  };

  // if user not logged in review dialog not open
  const handleOpenDialog = () => {
    if (!userData) {
      return;
    }
    setOpen(true);
  };

  return (
    <div className="bg-white rounded-xl p-4">
      <p className="font-bold mb-4 md:mb-7">View All Products</p>

      <h3 className="md:text-5xl text-2xl font-semibold">{product?.name}</h3>

      <p className="my-3 md:text-2xl text-xl text-gray-500">{product?.brand}</p>

      <div className="flex items-center gap-2 my-4">
        <h5 className="md:text-3xl text-2xl font-bold">${price}</h5>
        <p>SKU: {product?.sku}</p>
      </div>

      <div className="flex items-center gap-2 mb-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar
            key={i}
            className={
              i < (product?.reviews?.summary?.average_rating ?? 0)
                ? "text-yellow-400"
                : "text-gray-300"
            }
          />
        ))}

        <span className="text-gray-500 text-sm">
          ({product?.reviews?.summary?.total_reviews} Review)
        </span>

        <Dialog
          open={open}
          onOpenChange={(next) => {
            if (!userData) {
              toast.error("You have to login first");
              return;
            }
            setOpen(next);
          }}
        >
          <DialogTrigger asChild>
            <span
              className="cursor-pointer underline"
              onClick={handleOpenDialog}
            >
              Write a Review
            </span>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Write a Review</DialogTitle>
            </DialogHeader>

            <div className="grid gap-6 mt-4">
              {/* Rating */}
              <div>
                <Label className="mb-2 block">
                  Rating <span className="text-red-500">*</span>
                </Label>

                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setRating(s)}
                      onMouseEnter={() => setHoverRating(s)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      <Star
                        className={`w-7 h-7 ${
                          s <= (hoverRating || rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <Textarea
                placeholder="Your review comments"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <PrimaryBtn
                text={loading ? "Submitting..." : "Submit"}
                className="text-white"
                onClick={handleReviewAdd}
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <AddOnsAccordion product={product} />

      {product?.pricing?.stock_status === "out_of_stock" ? (
        <p className="text-red-500 font-bold">Out of Stock</p>
      ) : (
        <p>In Stock: {product?.pricing?.stock_quantity}</p>
      )}

      {/* Quantity */}
      <div className="flex items-center my-4 gap-5">
        <span className="font-bold">Quantity:</span>
        <div className="flex items-center border py-2 rounded-lg overflow-hidden">
          <button
            disabled={
              product?.pricing?.stock_status === "out_of_stock" || quantity <= 1
            }
            className="disabled:cursor-not-allowed px-3 border-r"
            onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
          >
            -
          </button>
          <span className="px-4">{quantity}</span>
          <button
            disabled={
              product?.pricing?.stock_status === "out_of_stock" ||
              quantity >= product?.pricing?.stock_quantity
            }
            className="disabled:cursor-not-allowed px-3 border-l"
            onClick={() =>
              setQuantity(
                quantity + 1 <= product?.pricing?.stock_quantity
                  ? quantity + 1
                  : quantity
              )
            }
          >
            +
          </button>
        </div>
      </div>

      {/* Buttons */}
      <PrimaryBtn
        isLoading={
          isPending || product?.pricing?.stock_status === "out_of_stock"
        }
        onClick={handleAddToCart}
        text="Add to Cart"
        className="w-full text-white"
      />

      {/* Highlights */}
      <ul className="space-y-3 mt-6">
        {highlights.map((h) => (
          <li key={h.id} className="flex gap-3">
            <FaCheck className="text-primary mt-1" />
            <span>{h.text}</span>
          </li>
        ))}
      </ul>

      <ReturnPolicyAccordion />
      <ShippingPolicyAccordion />
    </div>
  );
}
