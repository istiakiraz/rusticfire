import { useMutation } from "@tanstack/react-query";
import useAxiosSecure from "../useAxiosSecure";

export default function useAddtoWishlist({ onSuccess, onError }) {
  const axiosSecure = useAxiosSecure();

  return useMutation({
    mutationKey: ["addToWishlist"],
    mutationFn: async (submissionData) => {
      const res = await axiosSecure.post(`/wishlist/store`, submissionData);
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
