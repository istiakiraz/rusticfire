import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import ReturnSvg from "../Svg/ReturnSvg";
import { LiaShippingFastSolid } from "react-icons/lia";
import { Link } from "react-router";

export default function AddOnsAccordion({ product }) {
  const optionalItems = product?.optional_items || {};

  return (
    <div className="pb-6">
      <Accordion type="single" collapsible>
        {Object.entries(optionalItems).map(([groupName, items]) => (
          <AccordionItem
            key={groupName}
            value={groupName}
            className="w-full border border-orange-300 rounded-xl p-4 mt-8 bg-[#f8efec]"
          >
            <AccordionTrigger className="flex justify-between items-center cursor-pointer text-lg font-semibold">
              <span className="capitalize">
                {groupName}
                <span className="text-gray-500 text-sm">
                  {" "}
                  (Optional add-ons)
                </span>
              </span>
            </AccordionTrigger>

            <AccordionContent>
              <div className="flex flex-col md:gap-4 mt-4">
                {items.map((opt, idx) => (
                  <div
                    key={idx}
                    className="border rounded-xl p-4 mt-4 border-gray-400 flex gap-4 items-center"
                  >
                    <img
                      src={opt.image}
                      alt={opt.name}
                      className="md:w-28 w-20 h-auto border"
                    />

                    <div className="flex-1">
                      <p className="font-semibold text-gray-700">{opt.name}</p>

                      <p className="text-lg font-bold mt-1">
                        ${opt.price?.toFixed?.(2) || opt.price}
                        <span className="text-sm text-gray-500">
                          {" "}
                          (Excl. Tax)
                        </span>
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        SKU: {opt.sku}
                      </p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center border rounded-lg overflow-hidden">
                      <Button variant="ghost" className="rounded-none px-3">
                        <Minus size={16} />
                      </Button>
                      <span className="px-4">0</span>
                      <Button variant="ghost" className="rounded-none px-3">
                        <Plus size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export function ReturnPolicyAccordion() {
  return (
    <div className="w-full border border-orange-300 rounded-xl p-4 bg-[#f8efec] mt-6">
      <Accordion type="single" collapsible>
        <AccordionItem value="return-policy" className="border-none">
          <AccordionTrigger className="flex cursor-pointer  ">
            <div className="flex flex-col justify-between items-left text-lg font-semibold">
              <h5 className="flex items-center gap-2">
                <ReturnSvg /> Return Policy
              </h5>

              <p className="text-sm font-normal mt-2  text-gray-500">
                Rustic Fire has a <strong>30-day return policy</strong> on all
                new items in original packaging. Please contact{" "}
                <strong>support@unitedfireplaces.com</strong> for any return or
                damage inquiries.
              </p>
            </div>
          </AccordionTrigger>

          <AccordionContent>
            <div className="flex flex-col gap-4 mt-4 text-gray-700 leading-relaxed">
              <p>
                {" "}
                For more information, please visit our {" "}
                <Link
                  to="/returns-and-refund-policy"
                  className="text-primary hover:underline duration-300 ease-in-out font-semibold"
                >
                  Return and Refund Policy.
                </Link>
              </p>

              <h3 className="font-semibold text-lg">Shipping Policy</h3>
              <p>
                Standard shipping times vary by product and location. Tracking
                details are sent once your order ships.
              </p>

              <h3 className="font-semibold text-lg">Recently Viewed</h3>

              <h3 className="font-semibold text-lg">Company Details</h3>
              <div className="space-y-1">
                <p>Rustic Fire</p>
                <p>(844) 778-2347</p>
                <p>support@unitedfireplaces.com</p>
                <p>
                  2810 N Church St #797810, Wilmington, Delaware, 19802, United
                  States
                </p>
                <p>Monday - Friday 09:00 AM - 05:00 PM (EST)</p>
              </div>

              <h3 className="font-semibold text-lg">Categories</h3>
              <ul className="list-disc ml-6 space-y-1">
                <li>All Products</li>
                <li>Fireplaces</li>
                <li>Grills</li>
                <li>Outdoor Living</li>
                <li>Venting</li>
                <li>Log Sets Information</li>
                <li>Payment Policy</li>
                <li>Track Your Order</li>
                <li>Contact Us</li>
                <li>Terms and Conditions</li>
                <li>Returns and Refund policy</li>
                <li>Shipping Policy</li>
                <li>Privacy Policy</li>
                <li>Disclaimer</li>
                <li>About Us</li>
                <li>Text Message Opt-In Services</li>
                <li>Frequently Asked Questions (FAQs)</li>
                <li>Blog</li>
                <li>Sitemap</li>
              </ul>

              <p>
                {" "}
                Read the full policy:{" "}
                <Link
                  to="/returns-and-refund-policy"
                  className="text-primary hover:font-bold duration-300 ease-in-out underline font-semibold"
                >
                  Returns and Refund Policy
                </Link>
              </p>

              <p className="text-sm text-gray-500 mt-4">
                © copyright 2025 Rustic Fire.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function ShippingPolicyAccordion() {
  return (
    <div className="w-full border border-orange-300 rounded-xl p-4 bg-[#f8efec] mt-6">
      <Accordion type="single" collapsible>
        <AccordionItem value="return-policy" className="border-none">
          <AccordionTrigger className="flex cursor-pointer  ">
            <div className="flex flex-col justify-between items-left text-lg font-semibold">
              <h5 className="flex items-center gap-2">
                <LiaShippingFastSolid size={24} />
                Shipping Policy
              </h5>
            </div>
          </AccordionTrigger>

          <AccordionContent>
            <div className="flex flex-col gap-4 mt-4 text-gray-700 leading-relaxed">
              <p>
                Standard shipping times vary by product and location. Tracking
                details are sent once your order ships.
              </p>
              <p>
                {" "}
                Read the full policy:{" "}
                <Link
                  to="/shipping-policy"
                  className="text-primary hover:font-bold duration-300 ease-in-out underline font-semibold"
                >
                  Shipping Policy.{" "}
                </Link>
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
