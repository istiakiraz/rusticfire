// import React from "react";
// import Breadcrumb from "../../components/common/Breadcrumb";
// import { AiFillExclamationCircle } from "react-icons/ai";
// import { useQuery } from "@tanstack/react-query";
// import useAxiosSecure from "../../hooks/useAxiosSecure";

// export default function OrdersPage() {
//   const axiosSecure = useAxiosSecure();

  
//   // fetch feature data
//   const { data: orderProducts, isLoading } = useQuery({
//     queryKey: ["order-products"],
//     queryFn: async () => {
//       const res = await axiosSecure.get("/order/index?status=paid");
//       return res.data;
//     },
//   });

//     if(isLoading){
//     return <>
//     <p>loading....</p>
//     </>
//   }

//   // all feature product
//   const products = orderProducts?.data;

//   console.log(products)

  
  
//   return (
//     <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
//       <Breadcrumb />

//       <div className="py-10">
//         <header className="flex items-center flex-col mb-8 md:mb-10">
//           <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
//             Orders
//           </h1>
//         </header>

//         <div className="bg-gray-300 rounded-md gap-2 py-3 flex w-fit mx-auto text-sm md:text-base items-center my-20 justify-center px-4">
//           <AiFillExclamationCircle size={24} /> You haven't placed any orders
//           with us. When you do, their status will appear on this page.
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";

// shadcn components
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";

export default function OrdersPage() {
  const axiosSecure = useAxiosSecure();

  const { data: orderProducts, isLoading } = useQuery({
    queryKey: ["order-products"],
    queryFn: async () => {
      const res = await axiosSecure.get("/order/index?status=paid");
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <section className="mx-auto w-11/12 2xl:w-9/12 py-12">
        <Breadcrumb />
        <p className="mt-10 text-center animate-pulse text-gray-500">
          Loading orders…
        </p>
      </section>
    );
  }

  const products = orderProducts?.data ?? [];

  return (
    <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <header className="flex items-center flex-col mb-10">
        <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
          Orders
        </h1>
      </header>

      {/* Empty state */}
      {products.length === 0 && (
        <div className="bg-gray-200 rounded-md gap-2 py-4 flex w-fit mx-auto text-sm md:text-base items-center my-20 justify-center px-5">
          You haven't placed any orders yet.
        </div>
      )}

      {/* Orders List */}
      <div className="space-y-6">
        {products.map((order) => {
          const total = order.order_items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );

          return (
            <Card key={order.id} className="shadow-sm border rounded-2xl">
              <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <CardTitle className="text-lg">
                  Order #{order.id}
                </CardTitle>

                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="uppercase tracking-wide"
                  >
                    {order.payment_method}
                  </Badge>

                  <Badge
                    className={
                      order.status === "paid"
                        ? "bg-green-600 text-white"
                        : "bg-yellow-500 text-black"
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
              </CardHeader>

              <Separator />

              <CardContent className="mt-4 space-y-4">
                {/* Order Meta */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <p>
                    <span className="font-semibold">Payment ID:</span>{" "}
                    {order.payment_id}
                  </p>
                  <p>
                    <span className="font-semibold">Placed:</span>{" "}
                    {new Date(order.created_at).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="font-semibold">Total:</span> ${total}
                  </p>
                </div>

                {/* Items Table */}
                <div className="mt-2 overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product ID</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Total</TableHead>
                      </TableRow>
                    </TableHeader>

                    <TableBody>
                      {order.order_items.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>{item.product_id}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell>${item.price}</TableCell>
                          <TableCell>
                            ${item.quantity * item.price}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

