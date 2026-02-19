import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useForm, Controller } from "react-hook-form";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function AddressPage() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Address Data:", data);
    toast.success("Add Address Successfully ");
    reset()
  };

  const inputClass = (error) =>
    `w-full border rounded-md px-3 py-2 mt-1 ${
      error ? "border-red-500" : "border-gray-400"
    } focus:border-primary border-2 focus:outline-none`;

  return (
    <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Address
          </h1>
        </header>

        <div className="bg-secondary  overflow-y-auto rounded-xl">
          <h4 className="md:text-3xl text-xl font-bold mb-4 md:mb-12">Add Address</h4>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-medium">First Name</label>
                <input
                  {...register("firstName", { required: true })}
                  className={inputClass(errors.firstName)}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="font-medium">Last Name</label>
                <input
                  {...register("lastName", { required: true })}
                  className={inputClass(errors.lastName)}
                  placeholder="Enter your name"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-medium">Email</label>
                <input
                  {...register("email", { required: true })}
                  className={inputClass(errors.email)}
                  placeholder="Example@gmail.com"
                />
              </div>

              <div>
                <label className="font-medium">Phone Number</label>
                <input
                  {...register("phone", { required: true })}
                  className={inputClass(errors.phone)}
                  placeholder="Enter phone number"
                />
              </div>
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
                    <SelectTrigger
                      className={`w-full rounded text-base min-h-10.5 ${
                        errors.country ? "border-red-500" : "border-gray-500"
                      } focus:border-red-500`}
                    >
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

            {/* City / State / Zip */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="font-medium">City</label>
                <input
                  {...register("city", { required: true })}
                  className={inputClass(errors.city)}
                  placeholder="Enter city"
                />
              </div>
              <div>
                <label className="font-medium">State</label>
                <input
                  {...register("state", { required: true })}
                  className={inputClass(errors.state)}
                  placeholder="Enter state"
                />
              </div>
              <div>
                <label className="font-medium">Zip Code</label>
                <input
                  {...register("zip", { required: true })}
                  className={inputClass(errors.zip)}
                  placeholder="Enter zip"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="font-medium">Description</label>
              <textarea
                {...register("description")}
                className={`w-full border rounded-md px-3 resize-none py-2 mt-1 h-32 border-gray-400 focus:border-red-500`}
                placeholder="Write your address description..."
              ></textarea>
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                {...register("terms", { required: true })}
                className={`h-5 accent-primary w-5 ${
                  errors.terms ? "border-red-500" : "border-gray-400"
                }`}
              />
              <p>I have read and agree to the Terms and Conditions.</p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-primary/90 duration-300"
            >
              Set
            </button>

            <button
              type="button"
              onClick={() => reset()}
              className="w-full bg-primary text-white py-3 md:mt-8 rounded-md font-semibold hover:bg-primary/90 duration-300"
            >
              Add New Address +
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
