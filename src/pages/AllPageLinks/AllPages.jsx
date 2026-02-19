import { Link } from "react-router";

const AllPages = () => {
  const AllPagesLinks = [
    // ==== MAIN PAGES ====
    { name: "🏠 Home Page", link: "/" },
    { name: "🛒 All Products", link: "/all-products" },
    { name: "📄 Single Product Details", link: "/all-products/1" },
    { name: "📄 About Us", link: "/about-us" },
    { name: "☎️ Contact Us", link: "/contact-us" },
    { name: "🛍️ Cart", link: "/cart" },
    { name: "❓ FAQ", link: "/Faq" },
    { name: "📦 Track Order", link: "/track-your-order" },

    // ==== POLICY PAGES ====
    { name: "", link: "" },
    { name: "🚚 Shipping Policy", link: "/shipping-policy" },
    { name: "↩️ Returns & Refund Policy", link: "/returns-and-refund-policy" },
    { name: "🔒 Privacy Policy", link: "/privacy-policy" },
    { name: "💳 Payment Policy", link: "/payment-policy" },
    { name: "📘 Terms & Conditions", link: "/terms-and-conditions" },
    { name: "⚠️ Disclaimer", link: "/disclaimer" },

    // ==== USER ACCOUNT PAGES ====
    { name: "", link: "" },
    { name: "📦 My Orders", link: "/orders" },
    { name: "↩️ Returns", link: "/returns" },
    { name: "💬 Messages", link: "/messages" },
    { name: "🏠 Addresses", link: "/addresses" },
    { name: "❤️ Wishlists", link: "/wish-lists" },
    { name: "🕒 Recently Viewed", link: "/recently-viewed" },
    { name: "⚙️ Account Settings", link: "/account-settings" },

    // ==== AUTH PAGES ====
    { name: "", link: "" },
    { name: "🔐 Log In", link: "/auth/log-in" },
    { name: "📝 Create Account", link: "/auth/create-account" },
    { name: "🔁 Forgot Password", link: "/auth/forgot-password" },
    { name: "📧 Check Email", link: "/auth/check-email" },
    { name: "🔑 Reset Password", link: "/auth/reset-password" },
    { name: "✅ Success Page", link: "/auth/success" },
    { name: "🔢 Verify OTP", link: "/auth/verify-otp" },
    { name: "🎉 Verified Account", link: "/auth/verified-account" },
  ];

  return (
    <div className="py-28 px-20">
      <h1 className="text-4xl text-primary font-bold mb-10">All Pages</h1>

      <ul className="text-lg flex flex-col gap-3">
        {AllPagesLinks.map((item, index) => (
          <li key={index}>
            {item.name ? (
              <Link
                to={item.link}
                target="_blank"
                className="text-gray-700 hover:text-primary font-medium duration-300"
              >
                {item.name}
              </Link>
            ) : (
              <div className="my-4 border-b border-gray-300 w-1/2"></div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllPages;
