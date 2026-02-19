import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { X, ChevronDown } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
  DrawerHeader,
  DrawerClose,
} from "@/components/ui/drawer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import logo from "../assets/Img/RusticFireLogo.png";
import HeartSvg from "../components/Svg/HeartSvg";
import CartSvg from "../components/Svg/CartSvg";
import ProfileSvg from "../components/Svg/ProfileSvg";
import ArrowDownSvg from "../components/Svg/ArrowDownSvg";
import SearchSvg from "../components/Svg/SearchSvg";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import useLogout from "../hooks/auth/useLogout";
import CartButton from "../components/NavbarComponents/CartButton";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../hooks/useAxiosPublic";
import LogoutConfirmModal from "../components/common/LogoutConfirmModal";
import useGetWishlist from "../hooks/wishlist/useGetWishlist";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const accessToken = useSelector((state) => state?.userToken?.value);
  const axiosPublic = useAxiosPublic();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const { getWishlist } = useGetWishlist();
  const { mutate: logout } = useLogout();

  const handleLogout = () => {
    setLogoutOpen(false);
    setOpen(false);
    logout();
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".relative")) {
        setOpenDrop(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // product category link
  const { data: categoryData, isLoading } = useQuery({
    queryKey: ["category"],
    queryFn: async () => {
      const res = await axiosPublic.get("/products/category");
      return res.data.data;
    },
  });

  // nav links
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/Shop", label: "Shop" },
    { to: "/about-us", label: "About Us" },
    { to: "/contact-us", label: "Contact Us" },
    { to: "/policies", label: "Our Policies" },
    { to: "/faq", label: "FAQ" },
    { to: "/track-your-order", label: "Track Your Order" },
  ];

  // menu links
  const menuLinks = [
    { label: "Orders", path: "/orders" },
    { label: "Returns", path: "/returns" },
    // { label: "Messages", path: "/messages" },
    // { label: "Addresses", path: "/addresses" },
    { label: "Wishlist", path: "/wish-lists" },
    // { label: "Recently viewed", path: "/recently-viewed" },
    { label: "Account Settings", path: "/account-settings" },
  ];

  // policy links
  const { data: policyLinks, isPending } = useQuery({
    queryKey: ["policy"],
    queryFn: async () => {
      const res = await axiosPublic.get("/dynamic");
      return res.data.data;
    },
  });

  const [isOpen, setIsOpen] = useState(false);

  // const homeData = useSelector(state => state.site.homeData);

  // console.log(homeData)

  const toggleDrawer = () => {
    setOpen(!open);
    setIsOpen(!open);
  };

  return (
    <header className="w-full shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md bg-black/40 ">
      <div className="2xl:max-w-9/12 py-4 max-w-11/12 mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl w-24 lg:w-fit font-semibold text-primary"
        >
          <img
            src={logo}
            className="w-16 lg:w-26  object-cover"
            alt="rustic logo"
          />
        </Link>

        {/* desktop nav */}
        <nav className="hidden xl:flex justify-between  items-center space-x-6  text-white">
          {navLinks.map((link) => {
            // shop link
            if (link.label === "Shop") {
              return (
                <DropdownMenu key={link.to}>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center cursor-pointer gap-1 hover:text-primary focus:outline-none focus-visible:ring-0">
                      <span>Shop</span>
                      <ChevronDown size={16} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-48 mt-2 bg-white text-gray-800 rounded-none">
                    <DropdownMenuItem asChild>
                      <Link to={"/all-products"} state={{ category: [] }}>
                        All Products
                      </Link>
                    </DropdownMenuItem>
                    {isLoading ? (
                      <p>loading..</p>
                    ) : (
                      categoryData.map((cat, idx) => (
                        <DropdownMenuItem key={idx} asChild>
                          <Link
                            to={"/all-products"}
                            state={{ category: cat.slug }}
                          >
                            {cat.name}
                          </Link>
                        </DropdownMenuItem>
                      ))
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }

            // policies nav link
            if (link.label === "Our Policies") {
              return (
                <DropdownMenu key={link.to}>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center cursor-pointer gap-1 hover:text-primary focus:outline-none focus-visible:ring-0">
                      <span>Our Policies</span>
                      <ChevronDown size={16} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-48 mt-2 bg-white  text-gray-800 rounded-none">
                    {isPending ? (
                      <p>loading..</p>
                    ) : (
                      policyLinks.map((pol, idx) => (
                        <DropdownMenuItem key={idx} asChild>
                          <Link to={"/policy"} state={{ category: pol.slug }}>
                            {pol.title}
                          </Link>
                        </DropdownMenuItem>
                      ))
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }

            // normal nav
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `${
                    isActive
                      ? "text-white border-b-2 border-primary font-medium"
                      : "hover:text-primary"
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* desktop buttons */}
        <div className="hidden xl:flex  gap-4 items-center">
          {/* input search box  */}
          <button
            className="xl:block 2xl:hidden p-2"
            onClick={() => setShowPopup(!showPopup)}
          >
            <SearchSvg />
          </button>
          {/* popup search */}
          {showPopup && (
            <div className="absolute right-30 top-25 xl:block 2xl:hidden w-64 bg-white shadow-lg p-4 rounded-lg z-50">
              <input
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setOpenDrop(true);
                }}
                placeholder="Search Rustic Fire"
                className="w-full h-12  border rounded-lg px-4"
              />

              {openDrop && (
                <div className="mt-2 border rounded-lg p-3 text-sm text-gray-600">
                  {searchText
                    ? `Searching for "${searchText}"`
                    : "Start typing to search..."}
                </div>
              )}
            </div>
          )}

          {/* full search box */}
          <div className="relative hidden 2xl:block">
            <input
              value={searchText}
              onClick={() => setOpenDrop(true)}
              onChange={(e) => {
                setSearchText(e.target.value);
                setOpenDrop(true);
              }}
              placeholder="Search Rustic Fire"
              className="2xl:w-64 h-14 rounded-full text-gray-50 px-4 shadow-[inset_3px_4px_21px_0px_rgba(0,0,0,0.5),inset_-2px_-2px_5px_0px_rgba(255,255,255,0.5)] focus:outline-none py-6 focus:ring-2 focus:ring-primary pr-12"
            />

            {openDrop && (
              <div className="absolute top-full left-0 w-64 mt-2 bg-white p-4 shadow-lg text-sm rounded-lg">
                {searchText
                  ? `Searching for "${searchText}"`
                  : "Start typing to search..."}
              </div>
            )}

            <span className="absolute right-5 top-3.5 pointer-events-none">
              <SearchSvg />
            </span>
          </div>

          <Link
            className="text-white bg-primary p-3 hover:scale-105 rounded-full font-semibold duration-300 ease-in-out relative"
            to="/wish-lists"
          >
            <HeartSvg />

            {getWishlist?.data?.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                {getWishlist?.data?.length > 99
                  ? "99+"
                  : getWishlist?.data?.length}
              </span>
            )}
          </Link>

          <CartButton />

          {/* profile dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="text-white bg-primary flex items-center focus-visible:ring-0 focus-visible:outline-none focus:outline-none cursor-pointer gap-3 px-6! py-6 hover:scale-105 rounded-full font-semibold duration-300 ease-in-out">
                <ProfileSvg />
                <ArrowDownSvg />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-48 mt-2 bg-white rounded-none">
              {menuLinks.map((item, index) => (
                <DropdownMenuItem asChild key={index}>
                  <Link to={item.path}>{item.label}</Link>
                </DropdownMenuItem>
              ))}

              <div className="border-t my-1"></div>
              <DropdownMenuItem asChild>
                {accessToken ? (
                  <button
                    onClick={() => setLogoutOpen(true)}
                    className="w-full bg-primary px-2 text-center duration-300 cursor-pointer text-white font-medium py-1.5 rounded-sm hover:bg-primary/50! transition"
                  >
                    Sign Out
                  </button>
                ) : (
                  <Link
                    to="/auth/log-in"
                    className="w-full bg-primary px-2 text-center duration-300 cursor-pointer text-white font-medium py-1.5 rounded-sm hover:bg-primary/50! transition"
                  >
                    Sign In
                  </Link>
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <LogoutConfirmModal
            open={logoutOpen}
            onClose={() => setLogoutOpen(false)}
            onConfirm={handleLogout}
          />
        </div>

        {/* mobile drawer */}
        <Drawer
          open={open}
          onOpenChange={(val) => {
            setOpen(val);
            setIsOpen(val);
          }}
          direction="left"
        >
          <DrawerTrigger asChild>
            {/* hamburger btn */}
            <button
              onClick={toggleDrawer}
              type="button"
              className="inline-flex items-center p-2 w-8 h-8 justify-center text-sm text-secondary  xl:hidden  "
              aria-controls="navbar-sticky"
              aria-expanded={isOpen}
            >
              <div className="flex flex-col items-center  justify-center w-10 h-10 space-y-1.5">
                <span
                  className={`w-8 h-[3px] bg-primary rounded transition-all duration-300 ease-in-out ${
                    isOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                ></span>
                <span
                  className={`w-8 h-[3px] bg-primary rounded transition-all duration-300 ease-in-out ${
                    isOpen ? "opacity-0" : ""
                  }`}
                ></span>
                <span
                  className={`w-8 h-[3px] bg-primary rounded transition-all duration-300 ease-in-out ${
                    isOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                ></span>
              </div>
            </button>
          </DrawerTrigger>

          <DrawerContent className="h-full w-3/4 sm:w-1/2 bg-primary/70 backdrop-blur-md  fixed left-0 top-0 rounded-none">
            <DrawerHeader className="flex items-end justify-end">
              <DrawerClose asChild>
                <button className="text-white p-2">
                  <X className="h-5 w-5" />
                </button>
              </DrawerClose>
            </DrawerHeader>

            <nav className="flex flex-col justify-between h-full">
              <div className="flex flex-col max-h-100  overflow-y-auto p-5 pt-0 space-y-4">
                {navLinks.map((link) => {
                  // shop link
                  if (link.label === "Shop") {
                    return (
                      <Accordion type="single" collapsible>
                        <AccordionItem value="shop">
                          <AccordionTrigger className="text-white py-0 hover:text-black duration-300 ease-in-out">
                            Shop
                          </AccordionTrigger>

                          <AccordionContent>
                            <div>
                              <Link
                                onClick={() => {
                                  setOpen(false);
                                  setIsOpen(false);
                                }}
                                className="text-sm border-b text-gray-200 hover:text-black"
                                to={"/all-products"}
                                state={{ category: [] }}
                              >
                                All Products
                              </Link>
                            </div>

                            {isLoading ? (
                              <p>Loading...</p>
                            ) : (
                              categoryData.map((cat, idx) => (
                                <div
                                  className="flex flex-col space-y-2 pt-2 pl-3"
                                  key={idx}
                                  asChild
                                >
                                  <Link
                                    onClick={() => {
                                      setOpen(false);
                                      setIsOpen(false);
                                    }}
                                    className="text-sm border-b text-gray-200 hover:text-black"
                                    to={"/all-products"}
                                    state={{ category: cat.slug }}
                                  >
                                    {cat.name}
                                  </Link>
                                </div>
                              ))
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    );
                  }

                  // policies nav link
                  if (link.label === "Our Policies") {
                    return (
                      <Accordion type="single" collapsible>
                        <AccordionItem value="policies">
                          <AccordionTrigger className="text-white py-0 hover:text-black duration-300 ease-in-out">
                            Our Policies
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="flex flex-col space-y-2 pt-2 pl-3">
                              {isPending ? (
                                <p>Loading...</p>
                              ) : (
                                policyLinks.map((pol, idx) => (
                                  <div
                                    className="flex flex-col space-y-2 pt-2 pl-3"
                                    key={idx}
                                    asChild
                                  >
                                    <Link
                                      onClick={() => {
                                        setOpen(false);
                                        setIsOpen(false);
                                      }}
                                      className="text-sm border-b text-gray-200 hover:text-black"
                                      to={"/policy"}
                                      state={{ category: pol.slug }}
                                    >
                                      {pol.title}
                                    </Link>
                                  </div>
                                ))
                              )}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    );
                  }

                  return (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => {
                        setOpen(false);
                        setIsOpen(false);
                      }}
                      className="text-sm text-white duration-300 ease-in-out hover:text-black"
                    >
                      {link.label}
                    </NavLink>
                  );
                })}
              </div>

              <div className=" flex flex-col pb-10 gap-4 items-left px-4">
                <div className="flex  items-start gap-2">
                  <Link
                    onClick={() => {
                      setOpen(false);
                      setIsOpen(false);
                    }}
                    className="text-white bg-primary p-3 hover:scale-105 rounded-full font-semibold duration-300 ease-in-out"
                    to="/wish-lists"
                  >
                    <HeartSvg />
                  </Link>

                  <Link
                    onClick={() => {
                      setOpen(false);
                      setIsOpen(false);
                    }}
                    className="text-white bg-primary p-3 hover:scale-105 rounded-full font-semibold duration-300 ease-in-out"
                    to="/cart"
                  >
                    <CartSvg />
                  </Link>

                  {/* Profile Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="text-white bg-primary flex items-center focus-visible:ring-0 focus-visible:outline-none focus:outline-none cursor-pointer gap-3 px-6! py-6 hover:scale-105 rounded-full font-semibold duration-300 ease-in-out">
                        <ProfileSvg />
                        <ArrowDownSvg />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-48 mt-2 bg-white rounded-none">
                      {menuLinks.map((item, index) => (
                        <DropdownMenuItem asChild key={index}>
                          <Link
                            onClick={() => {
                              setOpen(false);
                              setIsOpen(false);
                            }}
                            to={item.path}
                          >
                            {item.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}

                      <div className="border-t my-1"></div>
                      <DropdownMenuItem asChild>
                        <DrawerClose asChild>
                          {accessToken ? (
                            <button
                              onClick={() => setLogoutOpen(true)}
                              className="w-full bg-primary px-2 text-center duration-300 cursor-pointer text-white font-medium py-1.5 rounded-sm hover:bg-primary/50! transition"
                            >
                              Sign Out
                            </button>
                          ) : (
                            <Link
                              to="/auth/log-in"
                              className="w-full bg-primary px-2 text-center duration-300 cursor-pointer text-white font-medium py-1.5 rounded-sm hover:bg-primary/50! transition"
                            >
                              Sign In
                            </Link>
                          )}
                        </DrawerClose>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <LogoutConfirmModal
                    open={logoutOpen}
                    onClose={() => setLogoutOpen(false)}
                    onConfirm={handleLogout}
                  />
                </div>
                <div className="relative">
                  <input
                    placeholder="Search Rustic Fire"
                    className="w-full h-10 rounded-full text-gray-50 px-4 shadow-[inset_3px_4px_21px_0px_rgba(0,0,0,0.5),inset_-2px_-2px_5px_0px_rgba(255,255,255,0.5)] focus:outline-none py-6 focus:ring-2 focus:ring-primary"
                    type="text"
                  />
                  <span className="absolute scale-75 right-3 top-3">
                    <SearchSvg />
                  </span>
                </div>
              </div>
            </nav>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  );
}
