import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import handleApiError from "../../services/handleApiError";
import useAxiosSecure from "../useAxiosSecure";
import { toast } from "sonner";
import Cookies from "js-cookie";

export const useSetAddress = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["setAddress"],
        mutationFn: async (formData) => {
            const payload = new FormData();
            payload.append("name", formData.name);
            payload.append("email", formData.email);
            payload.append("phone", formData.phone);
            payload.append("address", formData.address);
            payload.append("city", formData.city);
            payload.append("state", formData.state);
            payload.append("country", formData.country);
            payload.append("zipcode", formData.zipcode);

            const res = await axiosSecure.post("/payment/set/address", payload, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return res?.data;
        },
        onSuccess: (data) => {
            if (data?.success) {
                toast.success(data?.message || "Address added successfully");
                queryClient.invalidateQueries({ queryKey: ["address"] });
            } else {
                toast.error(data?.message || "Failed to add address");
            }
        },
        onError: (error) => {
            handleApiError({
                error,
                errorMessage: "Failed to add address",
            });
        },
    });
};

export const useGetAddresses = () => {
    const axiosSecure = useAxiosSecure();

    const user = Cookies.get("user");
    const userData = user ? JSON.parse(user) : null;

    return useQuery({
        queryKey: ["address"],
        queryFn: async () => {
            const res = await axiosSecure.get("/payment/get/address");
            return res?.data;
        },
        refetchOnWindowFocus: true,
        enabled: !!userData,
    });
};

export const useCheckout = () => {
    const axiosSecure = useAxiosSecure();

    return useMutation({
        mutationKey: ["checkout"],
        mutationFn: async ({ address_id }) => {
            const formData = new FormData();
            formData.append("address_id", address_id);

            const res = await axiosSecure.post("/payment/checkout", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return res?.data;
        },
        onSuccess: (data) => {
            if (data?.success && data?.data) {
                toast.success("Redirecting to payment...");
                window.location.href = data.data;
            } else {
                toast.error(data?.message || "Checkout failed");
            }
        },
        onError: (error) => {
            handleApiError({
                error,
                errorMessage: "Checkout failed",
            });
        },
    });
};
