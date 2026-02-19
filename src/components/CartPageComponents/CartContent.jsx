import { useMemo, useState, useEffect } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { FiTrash2 } from "react-icons/fi";
import { TbEdit } from "react-icons/tb";
import socialLogo1 from "../../assets/Img/amecanExpress.png";
import socialLogo2 from "../../assets/Img/visa.png";
import socialLogo3 from "../../assets/Img/discover.png";
import socialLogo4 from "../../assets/Img/mastercard.png";
import socialLogo5 from "../../assets/Img/Gpay.png";

import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useForm, Controller } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetCart, useDeleteCartItem, useUpdateCartItem } from "../../hooks/cart/cart.hook";
import { useSetAddress, useGetAddresses, useCheckout } from "../../hooks/payment/payment.hook";
import { toast } from "sonner";

const QuantitySelector = ({ id, initialQuantity }) => {
  const [quantity, setQuantity] = useState(initialQuantity);
  const { mutate: updateCartItem } = useUpdateCartItem();

  useEffect(() => {
    setQuantity(initialQuantity);
  }, [initialQuantity]);

  useEffect(() => {
    if (quantity === initialQuantity) return;

    const timeOutId = setTimeout(() => {
      updateCartItem({ id, quantity });
    }, 500);
    return () => clearTimeout(timeOutId);
  }, [quantity, id, initialQuantity, updateCartItem]);

  const handleIncrease = () => setQuantity(prev => prev + 1);
  const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="flex items-center border rounded-md p-2 w-fit gap-2">
      <button
        onClick={handleDecrease}
        disabled={quantity <= 1}
        className="p-1 border-r cursor-pointer hover:bg-gray-100 disabled:opacity-50"
      >
        <FaMinus size={10} />
      </button>
      <span className="w-6 text-center">{quantity}</span>
      <button
        onClick={handleIncrease}
        className="p-1 border-l cursor-pointer hover:bg-gray-100"
      >
        <FaPlus size={10} />
      </button>
    </div>
  );
};



export default function CartContent() {
  const { data: cartResponse, isLoading } = useGetCart();
  const cartItems = cartResponse?.data || [];
  const { mutate: deleteCartItem, isPending } = useDeleteCartItem();

  const { data: addressResponse, isLoading: isAddressLoading } = useGetAddresses();
  const addresses = addressResponse?.data || [];
  const { mutate: setAddress, isPending: isSettingAddress } = useSetAddress();
  const { mutate: checkout, isPending: isCheckingOut } = useCheckout();

  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddressId) {
      setSelectedAddressId(addresses[0].id);
    }
  }, [addresses, selectedAddressId]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "",
      city: "",
      state: "",
      zipcode: "",
      address: "",
      terms: false,
    },
  });

  const onSubmit = (data) => {
    const payload = {
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      address: data.address,
      city: data.city,
      state: data.state,
      country: data.country,
      zipcode: data.zipcode,
    };
    setAddress(payload, {
      onSuccess: () => {
        setIsDialogOpen(false);
        reset();
      }
    });
  };
  const termsChecked = watch("terms");

  const handleCheckout = () => {
    if (!selectedAddressId) {
      toast.error("Please select a shipping address");
      return;
    }
    checkout({ address_id: selectedAddressId });
  };

  // Handlers (Note: These should ideally be useMutation calls to update the DB)
  const handleIncrease = (id) => console.log("Increase", id);
  const handleDecrease = (id) => console.log("Decrease", id);
  const handleRemove = (id) => {
    deleteCartItem(id);
  };

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + (item.product.product_pricing.sale_price || item.product.product_pricing.price) * item.quantity,
    0
  );

  const columns = useMemo(
    () => [
      {
        accessorKey: "product",
        header: "Product",
        cell: ({ row }) => (
          <div className="flex items-center w-50 pl-4 gap-3">
            <img
              src={row.original.product.thumbnail_url}
              alt={row.original.product.name}
              className="w-26 h-16 rounded-md object-cover"
            />
            <div className="flex min-w-full flex-col gap-2">
              <span className="font-medium">{row.original.product.name}</span>
              {/* <span className="text-sm text-gray-500 line-clamp-1">
                {row.original.product.slug}
              </span> */}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "price",
        header: "Price",
        cell: ({ row }) => {
          const price = row.original.product.product_pricing.sale_price || row.original.product.product_pricing.price;
          return `$${price.toFixed(2)}`;
        },
      },
      {
        accessorKey: "quantity",
        header: "Quantity",
        cell: ({ row }) => (
          <QuantitySelector
            id={row.original.id}
            initialQuantity={row.original.quantity}
          />
        ),
      },
      {
        accessorKey: "total",
        header: "Total",
        cell: ({ row }) => {
          const price = row.original.product.product_pricing.sale_price || row.original.product.product_pricing.price;
          return `$${(price * row.original.quantity).toFixed(2)}`;
        },
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <button disabled={isPending} className="cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" onClick={() => handleRemove(row.original.id)}>
            <FiTrash2 color="red" size={18} />
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: cartItems,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });



  return (
    <div>
      <div className="grid lg:grid-cols-3 gap-10">
        {/* left side  */}
        <div className="md:col-span-2 bg-white overflow-x-auto py-10 px-5 rounded-xl">
          <table className="w-full min-w-[800px]">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="text-left text-gray-600">
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="pb-3">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {isLoading ? (
                // Skeleton Rows
                [...Array(3)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="py-4 flex items-center gap-3">
                      <div className="w-26 h-16 bg-gray-200 rounded-md" />
                      <div className="space-y-2">
                        <div className="h-4 w-32 bg-gray-200 rounded" />
                        <div className="h-3 w-48 bg-gray-100 rounded" />
                      </div>
                    </td>
                    <td className="py-4"><div className="h-4 w-12 bg-gray-200 rounded" /></td>
                    <td className="py-4"><div className="h-10 w-20 bg-gray-200 rounded" /></td>
                    <td className="py-4"><div className="h-4 w-12 bg-gray-200 rounded" /></td>
                    <td className="py-4"><div className="h-5 w-5 bg-gray-200 rounded-full" /></td>
                  </tr>
                ))
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="text-gray-800 text-sm md:text-base">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="py-4 first:rounded-tl-2xl last:rounded-br-2xl">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {!isLoading && cartItems.length === 0 && (
            <div className="text-center py-10 text-gray-500">Your cart is empty.</div>
          )}
        </div>

        {/* right side */}
        <div className="space-y-3">
          {/* Order Summary */}
          <div className="bg-gray-50 p-5 h-fit rounded-xl border">
            <h3 className="font-bold text-3xl border-b-2 pb-2 mb-4 text-gray-800">Order Summary</h3>
            <div className="flex justify-between text-gray-500 mb-5">
              <span className="text-xl">Subtotal</span>
              <span>{isLoading ? "..." : `$${totalAmount.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-gray-500 mb-5">
              <span className="text-xl">Shipping</span>
              <span>$00.00</span>
            </div>
            <div className="flex justify-between border-b-2 pb-2 text-gray-500 mb-5">
              <span className="text-xl">Discount</span>
              <span>$00.00</span>
            </div>
            <div className="flex justify-between text-gray-500 mb-5">
              <span className="text-xl">Total</span>
              <span className="text-black font-bold">
                {isLoading ? "..." : `$${totalAmount.toFixed(2)}`}
              </span>
            </div>
          </div>

          {/* Coupon Code */}
          <div className="bg-gray-50 p-5 h-fit rounded-xl border">
            <h3 className="font-bold text-3xl border-b-2 pb-2 mb-4 text-gray-800">Coupon Code</h3>
            <input
              placeholder="Enter Your Coupon Code"
              type="text"
              className="bg-gray-200 h-12 w-full px-2 rounded"
            />
            <button className="w-full border-primary rounded border text-primary py-2 mt-4 hover:bg-primary duration-300 ease-in-out hover:text-white cursor-pointer">
              Apply Your Coupon
            </button>
          </div>

          {/* Shipping Address */}
          <div className="bg-gray-50 p-5 h-fit rounded-xl border">
            <h3 className="font-bold text-3xl border-b-2 pb-2 mb-4 text-gray-800">Shipping Address</h3>

            <div className="space-y-4">
              {isAddressLoading ? (
                <p>Loading addresses...</p>
              ) : addresses.length > 0 ? (
                addresses.map((addr, idx) => (
                  <div key={addr.id} className="flex items-start gap-2 p-2 border rounded-md cursor-pointer hover:bg-gray-100" onClick={() => setSelectedAddressId(addr.id)}>
                    <input
                      type="radio"
                      name="selectedAddress"
                      className="mt-1"
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                    />
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-bold">{addr.name || `Address ${idx + 1}`}</p>
                      </div>
                      <p className="text-gray-500 text-sm">
                        {addr.address}, {addr.city}, {addr.state}, {addr.country}, {addr.zipcode}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {addr.phone}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No addresses found. Please add one.</p>
              )}
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <button className="w-full border-primary rounded border text-primary py-2 mt-4 hover:bg-primary duration-300 ease-in-out hover:text-white cursor-pointer">
                  Add Address
                </button>
              </DialogTrigger>
              <DialogContent className="bg-secondary lg:min-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold pb-1 border-primary w-fit border-b-3">
                    Add New Address
                  </DialogTitle>
                </DialogHeader>
                <form className="space-y-4 py-2" onSubmit={handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-medium">First Name</label>
                      <input
                        {...register("firstName", { required: true })}
                        className={`w-full border rounded-md px-3 py-2 mt-1 focus:outline-none ${errors.firstName ? "border-red-500" : "border-gray-300"}`}
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="font-medium">Last Name</label>
                      <input
                        {...register("lastName", { required: true })}
                        className={`w-full border rounded-md px-3 py-2 mt-1 focus:outline-none ${errors.lastName ? "border-red-500" : "border-gray-300"}`}
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-medium">Email</label>
                      <input
                        {...register("email", { required: true, pattern: /\S+@\S+\.\S+/ })}
                        className={`w-full border rounded-md px-3 py-2 mt-1 focus:outline-none ${errors.email ? "border-red-500" : "border-gray-300"}`}
                        placeholder="Example@gmail.com"
                      />
                    </div>
                    <div>
                      <label className="font-medium">Phone Number</label>
                      <input
                        {...register("phone", { required: true })}
                        className={`w-full border rounded-md px-3 py-2 mt-1 focus:outline-none ${errors.phone ? "border-red-500" : "border-gray-300"}`}
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-medium">Country</label>
                    <Controller
                      name="country"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className={`w-full border rounded min-h-10.5 focus:outline-none ${errors.country ? "border-red-500" : "border-gray-300"}`}>
                            <SelectValue placeholder="Choose a Country" />
                          </SelectTrigger>
                          <SelectContent className="bg-secondary">
                            <SelectItem value="bangladesh">Bangladesh</SelectItem>
                            <SelectItem value="usa">USA</SelectItem>
                            <SelectItem value="germany">Germany</SelectItem>
                            <SelectItem value="japan">Japan</SelectItem>
                            <SelectItem value="canada">Canada</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="font-medium">City</label>
                      <input
                        {...register("city", { required: true })}
                        className={`w-full border rounded-md px-3 py-2 mt-1 focus:outline-none ${errors.city ? "border-red-500" : "border-gray-300"}`}
                        placeholder="Enter city"
                      />
                    </div>
                    <div>
                      <label className="font-medium">State</label>
                      <input
                        {...register("state", { required: true })}
                        className={`w-full border rounded-md px-3 py-2 mt-1 focus:outline-none ${errors.state ? "border-red-500" : "border-gray-300"}`}
                        placeholder="Enter state"
                      />
                    </div>
                    <div>
                      <label className="font-medium">Zip Code</label>
                      <input
                        {...register("zipcode", { required: true })}
                        className={`w-full border rounded-md px-3 py-2 mt-1 focus:outline-none ${errors.zipcode ? "border-red-500" : "border-gray-300"}`}
                        placeholder="Enter zip"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-medium">Address</label>
                    <textarea
                      {...register("address", { required: true })}
                      className={`w-full border resize-none rounded-md px-3 py-2 mt-1 h-32 focus:outline-none ${errors.address ? "border-red-500" : "border-gray-300"}`}
                      placeholder="Write your address..."
                    ></textarea>
                  </div>
                  <div className="flex items-center gap-2 cursor-pointer" onClick={() => setValue("terms", !termsChecked)}>
                    <input
                      {...register("terms", { required: true })}
                      type="checkbox"
                      className="h-5 w-5 accent-primary pointer-events-none"
                      checked={termsChecked}
                      readOnly
                    />
                    <p>I have read and agree to the Terms and Conditions.</p>
                  </div>
                  <button disabled={isSettingAddress || !termsChecked} type="submit" className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-primary/90 duration-300 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isSettingAddress ? "Setting Address..." : "Set"}
                  </button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Payment Method */}
          <div className="bg-gray-50 p-5 h-fit rounded-xl border">
            <h3 className="font-bold text-3xl border-b-2 pb-2 mb-4 text-gray-800">Payment Method</h3>
            <div className="flex items-center place-content-center gap-2 my-4 *:hover:scale-105 *:duration-300 *:cursor-pointer">
              <img src={socialLogo1} alt="socialLogo" />
              <img src={socialLogo2} alt="socialLogo" />
              <img src={socialLogo3} alt="socialLogo" />
              <img src={socialLogo4} alt="socialLogo" />
              <img src={socialLogo5} alt="socialLogo" />
            </div>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut || cartItems.length === 0}
              className="w-full border-primary rounded border py-2 mt-4 bg-primary duration-300 ease-in-out text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCheckingOut ? "Processing..." : "Check Out"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}