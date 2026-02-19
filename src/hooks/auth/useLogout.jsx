import useAxiosSecure from "../useAxiosSecure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { clearUser } from "../../redux/userSlice";
import { setUserToken } from "../../redux/userTokenSlice";
import Cookies from "js-cookie";
import { toast } from "sonner";

export default function useLogout() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const dispatch = useDispatch();


  const clearSession = () => {
    Cookies.remove("accessToken");
    Cookies.remove("user");
    dispatch(clearUser(null));
    dispatch(setUserToken(null));

    queryClient.removeQueries({ queryKey: ["cart"] });
    queryClient.removeQueries({ queryKey: ["address"] });
    navigate("/", { replace: true });
  };

  return useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      const res = await axiosSecure.post("/logout");
      return res?.data;
    },

    onSuccess: (res) => {
      toast.success(res?.message || "Logout successfully");
      if (res?.success) clearSession();
    },

    onError: (err) => {
      toast.error(err?.message || "Logout failed");
      console.log(err || "Something went wrong");
      clearSession();
    },
  });
}


