import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import handleApiError from "../../services/handleApiError";
import useAxiosSecure from "../useAxiosSecure";
import { toast } from "sonner";
import Cookies from "js-cookie";

export const useGetCart = () => {
  const axiosSecure = useAxiosSecure();

  const user = Cookies.get("user");
  const userData = user ? JSON.parse(user) : null;

  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      try {
        const res = await axiosSecure.get("/cart");

                return res?.data;
            } catch (error) {
                handleApiError({
                    error,
                    throwError: true,
                    errorMessage: "Failed to fetch cart items",
                });
            }
        },
        staleTime: 1000 * 60 * 2,
        refetchOnWindowFocus: true,
        enabled: !!userData,
    });
}





export const useAddToCart = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["addToCart"],
    mutationFn: async ({ product_slug, quantity }) => {
      const formData = new FormData();
      formData.append("product_slug", product_slug);
      formData.append("quantity", quantity);

      const res = await axiosSecure.post("/cart/add", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return res?.data;
    },
    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data?.message || "Item added to cart");
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      } else {
        toast.error(data?.message || "Could not add to cart");
      }
    },
    onError: (error) => {
      if (error.response.data.status === "Unauthorised") {
        toast.error("You must log in before adding items to cart.");
        return;
      }
      handleApiError({
        error,
        errorMessage: "Failed to add item to cart",
      });
    },
  });
};

export const useDeleteCartItem = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteCartItem"],
    mutationFn: async (id) => {
      const res = await axiosSecure.delete(`/cart/item/${id}`);
      return res?.data;
    },
    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data?.message || "Cart item removed");
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      } else {
        toast.error(data?.message || "Could not remove item from cart");
      }
    },
    onError: (error) => {
      handleApiError({
        error,
        errorMessage: "Failed to remove item from cart",
      });
    },
  });
};

export const useUpdateCartItem = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateCartItem"],
    mutationFn: async ({ id, quantity }) => {
      const res = await axiosSecure.put(
        `/cart/item/${id}?quantity=${quantity}`
      );
      return res?.data;
    },
    onSuccess: (data) => {
      if (data?.success) {
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      }
    },
    onError: (error) => {
      handleApiError({
        error,
        errorMessage: "Failed to update cart item",
      });
    },
  });
};
