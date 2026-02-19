import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import { BsDot } from "react-icons/bs";
import ContactInfo from "../../components/common/ContactInfo";
import { Link } from "react-router";

const policyData = [
  {
    paragraphs: [
      "**Rustic Fire is here to help with any questions you may have. Our staff is available by phone (844) 778-2347 Monday - Friday 9 - 5 est. All email inquiries are responded to within 24 hours at: support@unitedfireplaces.com.",

      <>
        Rustic Fire and its affiliates offer a{" "}
        <span className="font-bold">30 day return policy</span>. Items{" "}
        <span className="font-bold">MUST</span> be returned in the original
        packaging in New condition or a 20% restocking fee will be charged.
      </>,
    ],
  },

  {
    title: "Cancellation Policy:",
    offerings: [
      "If you need to cancel an order, please email support@unitedfireplaces.com as soon as possible. Please include in your email, your order  number. Once your order is confirmed cancelled, we will provide you with confirmation via email. All order cancellations must be received via email. This allows us to have a date/time stamp of your request in the unlikely event that the order has already been shipped from our warehouse. If your order has not shipped, you will receive a refund within 24 hours of request.",
      "Unfortunately, orders cannot be cancelled after they have been shipped. If an order is requested to be cancelled after it has been shipped, you will be responsible for roundtrip shipping charges a possible 20% restocking fee as imposed by the warehouse.",
    ],
  },

  {
    title: "Damage Policy:",
    offerings: [
      "If you receive a damaged or defective item or are missing parts, contact support@unitedfireplaces.com within 24 hours of delivery for further instructions. All damage/defect issues do require email correspondence for resolution. Please keep all original packing materials and cartons available for repacking a return if that becomes necessary. We will make every effort to resolve the problem to your satisfaction. Replacements and/or replacement parts are sent as soon as possible.",

      <>
        {" "}
        <Link to="/" className="hover:text-primary duration-300">
          Unitedfireplaces.com
        </Link>{" "}
        makes every effort to provide high quality images to assist you in
        selecting your item. Some images may vary in color depending on your
        monitor color settings. Images can also vary on the web from how the
        actual item appears in your home depending on natural or artificial
        lighting. If precise colors are crucial to your order, please contact us
        by phone or e-mail for additional assistance.
      </>,
      "Our staff is fully trained to offer any assistance you may need. Our excellent packaging and shipping record are an indication of our commitment to reduce damage incidents. Pictures are requested in the event of damage. All damage must be reported in order to receive the appropriate resolution.",

      "If a replacement is declined and you would prefer to cancel your order you may do so under the following conditions. Once the return is checked in at one of our warehouses, we will issue a refund. The refund will be processed within 24 hours. This refund will be less a restocking fee and our actual shipping fees. Keep in mind we are not responsible for any damage which is not reported within 24 hours of arrival and/or noted on the delivery slip. We absolutely need all documentation to note the damage, as it is the easiest way for Rustic Fire to complete your claim with the shipping companies. If the items are not noted as damaged, and received in your possession, it again becomes very difficult to report any noticeable or unseen damage, so it is very important to inspect all packaging immediately upon receipt. Damages reported after 30 days of shipment receipt will not be entertained. Once items are in your possession, there is no way our team can ensure the products were not damaged on site or upon installation, and will not be able to issue any return or report a claim with the shipping companies. We will do our best to replace these items, but these items will be at the cost of the customer, and could have extended lead times, as many of these items are manufactured together and not as individual pieces.",

      "If you wish to return a product, you are required to e-mail support@theusticfire.com for a Return Authorization Number and further instructions. Your refund will not be processed without a Return Authorization Number.",
    ],
  },

  {
    title: "Return Policy:",
    offerings: [
      <>
        If you are not satisfied with your order, you may return the item/s in
        its original packaging within 30 days of receipt of the order. We{" "}
        <span className="font-bold">WILL NOT</span> accept returns on used items
        or items which have been installed. *Credits cannot be issued for items
        which are used, assembled or installed. All items not returned in
        re-saleable condition will be reported to the customer and further
        instructions will be sent.*
      </>,

      "The shipping and handling charges will not be refunded, and certain restocking fees may also be assessed depending on the item and the respective manufacturers policy (with maximum of 20%). While our orders are offered with free shipping, please be aware that if you return one of these products, our actual outbound shipping costs will be deducted from your refund. You will also be responsible for the return shipping charges.",
    ],

    afterText: [
      <>
        If you need to return an item, please contact us at{" "}
        <span className="font-bold">support@unitedfireplaces.com</span> with
        your order number and details about the product you would like to
        return. We will provide you with return instructions and Return
        Authorization Number that must be included with your order. <br />
      </>,
      <>
        All items shipped back to{" "}
        <Link to="/" className="hover:text-primary duration-300">
          Unitedfireplaces.com
        </Link>{" "}
        should be fully insured with the carrier you choose. Credits cannot be
        issued for items which are used/assembled/installed or items not
        returned in re-saleable condition.
      </>,
    ],
  },

  {
    title: "If your order arrives Damaged:",
    offerings: [
      "If you receive a damaged or defective item or are missing parts, contact support@unitedfireplaces.com within 24 hours of delivery for further instructions. Please keep all original packing materials and cartons available for repacking a return if that becomes necessary. We will make every effort to resolve the problem to your satisfaction. Replacement units and/or replacement parts are sent as soon as possible.",
      <>
        <Link to="/" className="hover:text-primary duration-300">
          Unitedfireplaces.com
        </Link>{" "}
        makes every effort to provide high quality images to assist you in
        selecting your item. Some images may vary in color depending on your
        monitor color settings. Images can also vary on the web from how the
        actual item appears in your home depending on natural or artificial
        lighting. If precise colors are crucial to your order we suggest
        contacting us by phone or e-mail for assistance.
      </>,
      "Our staff is fully trained to offer any assistance you may need. Our excellent packaging and shipping record are an indication of our commitment to reduce damage incidents. Pictures are requested in the event of damage.",

      "If a replacement is declined and you would prefer to cancel your order you may do so under the following conditions. Once the return is checked in at our warehouse we will issue a refund. This refund will be less a restocking fee and actual shipping charges. Keep in mind we will not be able to report any damage not reported within two days of arrival on freight, or LTL items and 30 days for any items shipped via ground service. All damaged items are recommended to be inspected upon arrival and any damages reported to support@unitedfireplaces.com. ",
      "If you wish to return a product, you are required to e-mail support@unitedfireplaces.com for a Return Authorization Number and further instructions. Your refund will not be processed without a Return Authorization Number.",
    ],

    afterText: [
      <>
        <span className="font-bold">
          {" "}
          <Link to="/" className="hover:text-primary duration-300">
            Unitedfireplaces.com
          </Link>{" "}
          recommends that all products are installed by a licensed installer.
        </span>{" "}
        Please review all model manuals and the installation guide to ensure
        products are installed correctly. Unitedfireplaces.com is not
        responsible for any errors in installation or incorrectly purchased
        products to be used for installation. Manufacturer's guides should
        always be used to verify required materials and products prior to
        installation.
      </>,
    ],
  },
];

// reuseable compo

const Section = ({ title, children }) => (
  <section className="mb-12">
    <h2 className="md:text-2xl text-xl font-bold text-gray-900 mb-4">
      {title}
    </h2>
    <div className="text-sm md:text-base max-w-none leading-7 text-gray-700 space-y-4">
      {children}
    </div>
  </section>
);

const OfferingItem = ({ text }) => (
  <li className="flex items-start">
    <BsDot className="w-5 h-5 mr-2 mt-1 shrink-0" />
    <span>{text}</span>
  </li>
);

export default function ReturnsPolicyPage() {
  return (
    <div className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-8 md:mb-10">
          <h1 className="md:text-5xl text-3xl text-center md:pb-3 border-b-4 w-fit border-primary font-bold">
            Returns and Refund Policy
          </h1>
        </header>

        <div>
          {policyData.map((item, index) => (
            <Section key={index} title={item.title}>
              {/* paragraphs */}
              {item.paragraphs &&
                item.paragraphs.map((p, pIndex) => <p key={pIndex}>{p}</p>)}

              {/* offerings */}
              {item.offerings && (
                <ul className="list-none p-0 space-y-3 mt-6">
                  {item.offerings.map((offer, oIndex) => (
                    <OfferingItem key={oIndex} text={offer} />
                  ))}
                </ul>
              )}

              {/* after text */}
              {item.afterText && <p>{item.afterText}</p>}
            </Section>
          ))}

          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
