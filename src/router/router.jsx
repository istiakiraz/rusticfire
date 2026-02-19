import { createBrowserRouter, Link, Navigate } from "react-router";
import MainLayouts from "../layouts/MainLayouts";
import AuthLayouts from "../layouts/AuthLayouts";
import LogIn from "../pages/AuthPages/LogIn";
import Forgot from "../pages/AuthPages/Forgot";
import CheckEmail from "../pages/AuthPages/CheckEmail";
import ResetPass from "../pages/AuthPages/ResetPass";
import Success from "../pages/AuthPages/Success";
import VerifyOtp from "../pages/AuthPages/VerifyOtp";
import VerifiedAccount from "../pages/AuthPages/VerifiedAccount";
import CreateAccount from "../pages/AuthPages/CreateAccount";
import Home from "../pages/HomePage/Home";
import AllProductsPage from "../pages/AllProductsPage/AllProductsPage";
import AllPages from "../pages/AllPageLinks/AllPages";
import AboutPage from "../pages/AboutPage/AboutPage";
import ContactUs from "../pages/ContactUsPage/ContactUs";
import CartPage from "../pages/CartPage/CartPage";
import ProductDetailsPage from "../pages/ProductDetailsPage/ProductDetailsPage";
import FaqPage from "../pages/FaqPage/FaqPage";
import TrackOrderPage from "../pages/TrackOrderPage/TrackOrderPage";
import ShippingPolicyPage from "../pages/PolicyPages/ShippingPolicyPage";
import OrdersPage from "../pages/OrdersPage/OrdersPage";
import ReturnsPage from "../pages/ReturnsPage/ReturnsPage";
import MessagesPage from "../pages/MessagesPage/MessagesPage";
import AddressPage from "../pages/AddressPage/AddressPage";
import WishlistPage from "../pages/WishlistPage/WishlistPage";
import RecentlyViewPage from "../pages/RecentlyViewPage/RecentlyViewPage";
import AccountSettingsPage from "../pages/AccountSettingsPage/AccountSettingsPage";
import ReturnsPolicyPage from "../pages/PolicyPages/ReturnsPolicyPage";
import PrivacyPolicyPage from "../pages/PolicyPages/PrivacyPolicyPage";
import PaymentPolicyPage from "../pages/PolicyPages/PaymentPolicyPage";
import TermsAndConditionsPage from "../pages/PolicyPages/TermsAndConditionsPage";
import DisclaimerPage from "../pages/PolicyPages/DisclaimerPage";
import PrivateRoute from "./PrivateRoute";
import OrderErrorPage from "../pages/OrdersPage/OrderErrorPage";
import PolicyPage from "@/pages/PolicyPages/PolicyPage";

export const router = createBrowserRouter([
  {
    path: "*",
    element: (
      <div className="text-center py-[120px] ">
        <p className="text-8xl font-extrabold mb-16 text-primary">404</p>
        <Link to="/" className="border-2 border-primary p-4 ">
          {" "}
          Go to home page
        </Link>
      </div>
    ),
  },
  {
    path: "/",
    Component: MainLayouts,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "all-products",
        Component: AllProductsPage,
        // loader: () => fetch("/products.json"),
      },
      {
        path: "all-products/:slug",
        Component: ProductDetailsPage,
        // loader: () => fetch("/products.json"),
      },
      {
        path: "about-us",
        Component: AboutPage,
      },
      {
        path: "contact-us",
        Component: ContactUs,
      },
      {
        path: "cart",
         element: <PrivateRoute>
          <CartPage/>
        </PrivateRoute>
      },
      {
        path: "Faq",
        Component: FaqPage,
      },
      {
        path: "track-your-order",
        Component: TrackOrderPage,
      },

      {
        path: "policy",
        Component: PolicyPage,
      },
      // {
      //   path: "returns-and-refund-policy",
      //   Component: ReturnsPolicyPage,
      // },
      // {
      //   path: "privacy-policy",
      //   Component: PrivacyPolicyPage,
      // },
      // {
      //   path: "payment-policy",
      //   Component: PaymentPolicyPage,
      // },
      // {
      //   path: "terms-and-conditions",
      //   Component: TermsAndConditionsPage,
      // },
      // {
      //   path: "disclaimer",
      //   Component: DisclaimerPage,
      // },
      {
        path: "orders",
        element: <PrivateRoute>
          <OrdersPage/>
        </PrivateRoute>
      },
      {
        path: "error-orders",
        element: <PrivateRoute>
          <OrderErrorPage/>
        </PrivateRoute>
      },

      {
        path: "returns",
        Component: ReturnsPage,
      },
      {
        path: "messages",
        Component:  MessagesPage,
      },
      {
        path: "addresses",
        Component:  AddressPage,
      },
      {
        path: "wish-lists",
        Component:  WishlistPage,
      },
      {
        path: "recently-viewed",
        Component: RecentlyViewPage,
      },
      {
        path: "account-settings",
        Component: AccountSettingsPage,
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayouts,
    children: [
      {
        index: true,
        element: <Navigate replace to="/auth/log-in" />,
      },
      {
        path: "log-in",
        Component: LogIn,
      },
      {
        path: "forgot-password",
        Component: Forgot,
      },
      {
        path: "check-email",
        Component: CheckEmail,
      },
      {
        path: "reset-password",
        Component: ResetPass,
      },
      {
        path: "success",
        Component: Success,
      },
      {
        path: "create-account",
        Component: CreateAccount,
      },
      {
        path: "verify-otp",
        Component: VerifyOtp,
      },
      {
        path: "verified-account",
        Component: VerifiedAccount,
      },
    ],
  },

  {
    path: "all-pages",
    Component: AllPages,
  },
]);
