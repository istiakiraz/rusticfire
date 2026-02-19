import { Link } from "react-router";
import { useGetCart } from "../../hooks/cart/cart.hook";
import CartSvg from "../Svg/CartSvg";

const CartButton = () => {
  const { data, isLoading } = useGetCart();
  // const cartCount = data?.data?.reduce((acc, item) => acc + item.quantity, 0) || 0;
  const cartCount = data?.data?.length;

  return (
    <Link
      className="text-white bg-primary p-3 hover:scale-105 rounded-full font-semibold duration-300 ease-in-out relative inline-flex items-center justify-center"
      to="/cart"
    >
      <CartSvg />

      {!isLoading && cartCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
