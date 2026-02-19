import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import FasterSvg from "../../components/Svg/FasterSvg";
import LocationSvg from "../../components/Svg/LocationSvg";
import TimeSvg from "../../components/Svg/TimeSvg";
import OrderBoxSvg from "../../components/Svg/OrderBoxSvg";
import HeartSvg from "../../components/Svg/HeartSvg";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "sonner";
import useAxiosPublic from "../../hooks/useAxiosPublic";

export default function CreateAccount() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [showPass2, setShowPass2] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();

  //API calling

  const axiosPublic = useAxiosPublic();

  const { mutate: registerMutation, isPending } = useMutation({
    mutationKey: ["register"],
    mutationFn: async (data) => {
      const res = await axiosPublic.post("/register", data);
      return res?.data;
    },
    onSuccess: (res, variables) => {
      // console.log(variables);
      toast.success(res?.message);
      navigate("/auth/verify-otp", { state: { email: variables?.email } });
    },
    onError: (err) => {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something Went Wrong!");
    },
  });

  // submitting form

  const onSubmit = (data) => {
    console.log(data);

    if (data.password == data.password_confirmation) {
      registerMutation(data);
    } else {
      toast.error("Password are not same");
    }
  };

  const benefits = [
    {
      id: 1,
      icon: <FasterSvg />,
      text: "Check Out Faster",
    },
    {
      id: 2,
      icon: <LocationSvg />,
      text: "Save multiple shipping addresses",
    },
    {
      id: 3,
      icon: <TimeSvg />,
      text: "Access your order history",
    },
    {
      id: 4,
      icon: <OrderBoxSvg />,
      text: "Track new orders",
    },
    {
      id: 5,
      icon: <HeartSvg />,
      text: "Save item to your Wishlist",
    },
  ];

  return (
    <div className=" py-10 w-11/12 mx-auto min-h-[calc(100vh-86px)] 2xl:w-9/12">
      {/* Title */}
      <h2 className="md:text-5xl text-3xl font-bold border-b-3 pb-3 border-primary w-fit mx-auto text-center mb-12">
        Create Account
      </h2>

      <div className="flex flex-col lg:flex-row items-start gap-12 justify-between">
        <div>
          <h3 className="md:text-3xl text-2xl w-full font-bold">
            New Customer?
          </h3>
          <ul className="space-y-3 mt-4 md:mt-8">
            {benefits.map((item) => (
              <li key={item.id} className="flex gap-2 items-center">
                <div className="bg-gray-400 rounded-full p-2">{item.icon}</div>
                <span className="text-gray-500">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* form side  */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 w-full  md:grid-cols-2 gap-5"
        >
          {/* First Name */}
          <div>
            <label className=" text-gray-500 flex justify-between font-medium mb-1">
              First Name <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("first_name", { required: true })}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter first name"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Last Name <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("last_name", { required: true })}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter last name"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Phone Number <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("phone", { required: true })}
              type="tel"
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter phone number"
            />
          </div>

          {/* Company Name */}
          <div>
            <label className="text-gray-500  font-medium mb-1">
              Company Name
            </label>
            <input
              {...register("company")}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter company name"
            />
          </div>

          {/* Address Line 1 */}
          <div>
            <label className="text-gray-500 flex justify-between  font-medium mb-1">
              Address Line 1 <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("address", { required: true })}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter address"
            />
          </div>

          {/* Address Line 2 */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Address Line 2
            </label>
            <input
              {...register("address2")}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter address (optional)"
            />
          </div>

          {/* Country */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Country <span className="text-xs">Required</span>
            </label>

            <Controller
              name="country"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full border-gray-500 rounded text-base min-h-10.5">
                    <SelectValue placeholder="Choose a Country" />
                  </SelectTrigger>
                  <SelectContent className="bg-secondary">
                    <SelectItem value="germany">Germany</SelectItem>
                    <SelectItem value="japan">Japan</SelectItem>
                    <SelectItem value="canada">Canada</SelectItem>
                    <SelectItem value="russia">Russia</SelectItem>
                    <SelectItem value="norway">Norway</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {/* City */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Suburb/City <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("city", { required: true })}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter city"
            />
          </div>

          {/* State */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              State/Province <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("state", { required: true })}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter state"
            />
          </div>

          {/* Zip */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Zip/Postcode <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("zip", { required: true })}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter zip"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Email Address <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter email"
            />
          </div>

          {/* Password */}

          <div className="mb-4 relative">
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Password <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("password", { required: true })}
              type={showPass ? "text" : "password"}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter password"
              name="password"
            />

            <button
              type="button"
              onClick={() => {
                setShowPass(!showPass);
              }}
              className="btn btn-xs absolute top-9.5  right-6"
            >
              {showPass ? (
                <FaEyeSlash color="black" size={22} />
              ) : (
                <FaEye color="black" size={22} />
              )}
            </button>
          </div>

          {/* Confirm Password */}

          <div className="mb-4 relative">
            <label className="text-gray-500 flex justify-between font-medium mb-1">
              Confirm Password <span className=" text-xs">Required</span>
            </label>
            <input
              {...register("password_confirmation", { required: true })}
              type={showPass2 ? "text" : "password"}
              className="w-full border border-gray-500 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Confirm Password"
              name="password_confirmation"
            />

            <button
              type="button"
              onClick={() => {
                setShowPass2(!showPass2);
              }}
              className="btn btn-xs absolute top-9.5  right-6"
            >
              {showPass2 ? (
                <FaEyeSlash color="black" size={22} />
              ) : (
                <FaEye color="black" size={22} />
              )}
            </button>
          </div>

          {/* Submit */}
          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              disabled={isPending}
              type="submit"
              className={`bg-primary hover:bg-orange-600 text-white font-medium px-10 py-2 rounded-md transition 
    ${isPending ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              {isPending ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
