import Breadcrumb from "../../components/common/Breadcrumb";
import useGetWishlist from "../../hooks/wishlist/useGetWishlist";
import { Eye, Trash } from "lucide-react";
import { Link } from "react-router";
import useDeteleWishlistItem from "../../hooks/wishlist/useDeteleWishlistItem";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useState } from "react";

const WishlistTable = ({
  items,
  onDeleteItem,
  deletingId,
  isDeletingPending,
}) => {
  if (items?.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Your wishlist is empty
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full  ">
        <thead>
          <tr>
            <th className="py-3 px-4 border-b text-left font-semibold text-gray-700">
              Product Image and Name
            </th>
            <th className="py-3 px-4 border-b text-center font-semibold text-gray-700">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {items?.map((item, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="py-3 px-4 border-b flex items-center gap-5">
                <img
                  src={item?.product?.thumbnail_url}
                  alt=""
                  className="size-10 rounded-sm"
                />{" "}
                {item?.product?.name}
              </td>

              <td className="py-3 px-4 border-b text-center">
                <div className="flex items-center justify-center gap-5">
                  <Link
                    to={`/all-products/${item?.product?.slug}`}
                    className="text-primary cursor-pointer font-medium"
                  >
                    <Eye />
                  </Link>

                  <button
                    onClick={() => onDeleteItem(item?.id)}
                    disabled={isDeletingPending && deletingId === item?.id}
                    className={`cursor-pointer font-medium transition
    ${
      isDeletingPending && deletingId === item?.id
        ? "text-red-500 animate-pulse cursor-wait"
        : "text-red-400 hover:text-red-800"
    }`}
                  >
                    <Trash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default function WishlistPage() {
  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState(null);

  const { getWishlist } = useGetWishlist();

  const { mutate: deleteWishlistItem, isPending: isDeletingPending } =
    useDeteleWishlistItem({
      onSuccess: (data) => {
        toast.success(data?.message || "Item removed from wishlist");
        setDeletingId(null);
        queryClient.invalidateQueries(["getWishlist"]);
      },
      onError: () => {
        setDeletingId(null);
      },
    });

  const handleDeleteItem = (id) => {
    setDeletingId(id);
    deleteWishlistItem(id);
  };

  return (
    <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Wish Lists
          </h1>
        </header>

        <WishlistTable
          items={getWishlist?.data}
          onDeleteItem={handleDeleteItem}
          deletingId={deletingId}
          isDeletingPending={isDeletingPending}
        />
      </div>
    </section>
  );
}
