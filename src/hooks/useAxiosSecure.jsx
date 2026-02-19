import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import Cookies from "js-cookie";

const useAxiosSecure = () => {
  const navigate = useNavigate();
  const accessToken = useSelector((state) => state?.userToken?.value);

  const axiosSecure = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api`,
    timeout: 30000,
  });

  // always attach latest token
  axiosSecure.interceptors.request.use(
    (config) => {
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    },
    (error) => Promise.reject(error),
  );

  axiosSecure.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        const status = error.response.status;

        if (status === 401 || status === 403) {
          toast.error("Session expired. Please log in again.");

          Cookies.remove("accessToken");
          Cookies.remove("user");

          navigate("/auth/log-in", { replace: true });
        } else if (status === 500) {
          toast.error("Internal server error. Try again later.");
        } else {
          toast.error("Request failed.");
        }
      } else if (error.request) {
        toast.error("Network issue, try again.");
      } else {
        toast.error("Unexpected error.");
      }

      return Promise.reject(error);
    },
  );

  return axiosSecure;
};

export default useAxiosSecure;
