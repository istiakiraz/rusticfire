import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { setHomeData } from "@/redux/siteSlice";

export default function GlobalDataLoader({ children }) {
  const axiosPublic = useAxiosPublic();
  const dispatch = useDispatch();

  const { data } = useQuery({
    queryKey: ["global"],
    queryFn: async () => {
      const res = await axiosPublic.get("/home");
      return res.data;
    },
  });
  useEffect(() => {
    if (data?.data) {
      dispatch(setHomeData(data.data));
    }
  }, [data, dispatch]);

  return children;
}
