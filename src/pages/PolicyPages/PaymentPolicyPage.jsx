import React from "react";
import ContactInfo from "../../components/common/ContactInfo";
import Breadcrumb from "../../components/common/Breadcrumb";
import { BsDot } from "react-icons/bs";
import { Link } from "react-router";

const policyData = [
  {
    paragraphs: [
      <>
        At{" "}
        <Link to="/" className="hover:text-primary font-bold duration-300">
          {" "}
          Rustic Fire
        </Link>
        , we make checkout safe, simple, and convenient.
      </>,
    ],
  },

  {
    title: "Accepted Payment Methods",
    paragraphs: ["We currently accept the following secure payment options:"],

    offerings: [
      "American Express",
      "Discover",
      "MasterCard",
      "Visa",
      "Google Pay",
    ],
  },

  {
    title: "Billing & Charges",

    offerings: [
      <>
        All prices are shown in <span className="font-bold">USD</span>.
      </>,
      <>
        Applicable <span className="font-bold">sales tax</span> is calculated at
        checkout based on your shipping address.
      </>,
      "For international or non-contiguous U.S. orders, additional shipping charges and duties may apply. You will be notified by email for approval before processing.",
    ],
  },

  {
    title: "Security",
    paragraphs: [
      "All transactions are encrypted and processed through trusted, PCI-compliant gateways to ensure your payment details remain secure.",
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

export default function PaymentPolicyPage() {
  return (
    <div className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-8 md:mb-10">
          <h1 className="md:text-5xl md:pb-3 text-2xl border-b-4 w-fit border-primary font-bold">
            Payment Policy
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
                <ul className="list-none p-0 space-y-1.5 md:space-y-3 mt-6">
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
