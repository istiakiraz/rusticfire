import { useMutation } from "@tanstack/react-query";
import useAxiosSecure from "../useAxiosSecure";

export default function useDeteleWishlistItem({ onSuccess, onError }) {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationKey: ["deleteWishlistItem"],
    mutationFn: async (itemId) => {
      const res = await axiosSecure.delete(`/wishlist/delete/${itemId}`);
      return res?.data;
    },
    onSuccess: (res) => {
      if (onSuccess) onSuccess(res);
    },
    onError: (err) => {
      if (onError) onError(err);
    },
  });
}
