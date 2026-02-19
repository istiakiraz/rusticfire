import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../useAxiosSecure";
import { useSelector } from "react-redux";

export default function useGetWishlist() {
  const userData = useSelector((state) => state.user.user);
  const userToken = useSelector((state) => state.userToken.value);
  const axiosSecure = useAxiosSecure();

  const {
    data: getWishlist,
    isLoading: wishlistLoading,
    isError: wishlistError,
  } = useQuery({
    queryKey: ["getWishlist"],
    queryFn: async () => {
      const response = await axiosSecure.get(`/wishlist/index`);
      return response?.data;
    },
    enabled: !!userData && !!userToken,
  });

  return {
    getWishlist,
    wishlistLoading,
    wishlistError,
  };
}
