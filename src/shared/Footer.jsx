import React from "react";
import logo from "../assets/Img/RusticFireLogo.png";
import socialLogo1 from "../assets/Img/amecanExpress.png";
import socialLogo2 from "../assets/Img/visa.png";
import socialLogo3 from "../assets/Img/discover.png";
import socialLogo4 from "../assets/Img/mastercard.png";
import socialLogo5 from "../assets/Img/Gpay.png";
import license1 from "../assets/Img/license1.png";
import license2 from "../assets/Img/license2.png";
import license3 from "../assets/Img/license3.png";
import InfoSvg from "../components/Svg/InfoSvg";
import ContactSvg from "../components/Svg/ContactSvg";
import MessageSvg from "../components/Svg/MessageSvg";
import LocationBlackSvg from "../components/Svg/LocationBlackSvg";
import { TfiWorld } from "react-icons/tfi";
import { IoCallOutline, IoTimeOutline } from "react-icons/io5";
import { Menu } from "lucide-react";
import { Link } from "react-router";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

export default function Footer() {
  const axiosPublic = useAxiosPublic();

  // product category link
  const { data: categoryData, isLoading } = useQuery({
    queryKey: ["category"],
    queryFn: async () => {
      const res = await axiosPublic.get("/products/category");
      return res.data.data;
    },
  });

  // policy links
  const { data: policyLinks, isPending } = useQuery({
    queryKey: ["policy"],
    queryFn: async () => {
      const res = await axiosPublic.get("/dynamic");
      return res.data.data;
    },
  });

  return (
    <footer className="bg-white">
      <div className="pt-8 w-11/12 2xl:w-9/12 mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-between gap-12 md:gap-6">
          {/* Logo Section */}
          <div className="max-w-80 flex  lg:items-center flex-col">
            <img src={logo} alt="logo" className="mb-4 w-28 lg:w-32" />

            <p className="text-sm text-gray-500 md:text-center">
              Premium fire solutions for your home. Creating warmth, comfort,
              and unforgettable moments.
            </p>

            {/* Social Logos */}
            <div className="flex items-center gap-2 my-4 *:hover:scale-105 *:duration-300 *:cursor-pointer">
              <img src={socialLogo1} alt="socialLogo" />
              <img src={socialLogo2} alt="socialLogo" />
              <img src={socialLogo3} alt="socialLogo" />
              <img src={socialLogo4} alt="socialLogo" />
              <img src={socialLogo5} alt="socialLogo" />
            </div>

            {/* License Logos */}
            <div className="flex items-center my-4 gap-3">
              <img className="w-15" src={license1} alt="license" />
              <img className="w-15" src={license2} alt="license" />
              <img className="w-15" src={license3} alt="license" />
            </div>
          </div>

          {/* Information Links */}
          <div>
            <p className="text-xl text-gray-800 flex items-center gap-2 font-semibold">
              <InfoSvg /> Information
            </p>

            <ul className="mt-3 flex flex-col gap-2 font-semibold">
              {isPending ? (
                <p>Loading...</p>
              ) : (
                policyLinks.map((pol, idx) => (
                  <div className="flex flex-col space-y-2 " key={idx}>
                    <Link to={"/policy"} state={{ category: pol.slug }}>
                      {pol.title}
                    </Link>
                  </div>
                ))
              )}

              <li>
                <Link to={"/faq"}>Frequently Asked Question (FAQs)</Link>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div>
            <p className="text-xl text-gray-800 flex items-center gap-2 font-semibold">
              <Menu /> Categories
            </p>

            <ul className="mt-3 flex flex-col gap-2 font-semibold">
              <li>
                <Link to={"/all-products"} state={{ category: [] }}>
                  All Products
                </Link>
              </li>

              {isLoading ? (
                <p>Loading...</p>
              ) : (
                categoryData.map((cat, idx) => (
                  <div className="flex flex-col space-y-2" key={idx}>
                    <Link to={"/all-products"} state={{ category: cat.slug }}>
                      {cat.name}
                    </Link>
                  </div>
                ))
              )}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="max-w-80">
            <p className="text-xl text-gray-800 flex items-center gap-2 font-semibold">
              <ContactSvg /> Contact
            </p>

            <ul className="mt-3 flex flex-col gap-6">
              <li className="flex items-center gap-2">
                <span>
                  <TfiWorld size={20} />{" "}
                </span>{" "}
                Rustic Fire
              </li>

              <li className="flex items-center gap-2">
                <span>
                  {" "}
                  <IoCallOutline size={22} />
                </span>{" "}
                (844) 545-7995
              </li>

              <li className="flex items-center gap-2">
                <MessageSvg /> support@unitedfireplaces.com
              </li>

              <li className="flex items-start gap-2">
                <span>
                  <LocationBlackSvg />
                </span>
                2810 N Church St #797810, Wilmington, Delaware 19802, United
                States
              </li>

              <li className="flex items-start gap-2">
                <span>
                  {" "}
                  <IoTimeOutline size={24} />
                </span>
                Monday - Friday 09:00 AM - 05:00 PM (EST)
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-black mt-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row text-gray-500 gap-2 items-center justify-between py-5 text-sm">
          <p>© 2024 Rustic Fire. All rights reserved.</p>

          <ul className="flex items-center gap-4 *:text-gray-500">
            {isPending ? (
              <p>Loading...</p>
            ) : (
              policyLinks.slice(0, 5).map((pol, idx) => (
                <div className="flex flex-col space-y-2 " key={idx}>
                  <Link to={"/policy"} state={{ category: pol.slug }}>
                    {pol.title}
                  </Link>
                </div>
              ))
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
