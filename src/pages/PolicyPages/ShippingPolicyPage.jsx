import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import ContactInfo from "../../components/common/ContactInfo";

const shippingPolicyData = [
  {
    title:
      "Rustic Fire offers free shipping on all orders in the Contiguous U.S.",
  },
  {
    title: "Shipping Policy",
    paragraphs: [
      "Our headquarters building is located in Delaware with our customer service being located in New York, but we ship from numerous warehouses across the U.S. to the quickest shipping to our customers. Our shipping time frame is typically 2 business days for processing and 5 - 7 business days transit time. Total shipping time is anywhere from 7 - 9 business days. In the occurrence we ship from one of our distribution locations or directly from the Manufacturer, the shipping times will vary and in some instances, extend past our shipping times. We do ask for patience in these cases as we ship you the products you ordered as quickly as possible.",
      <>
        <p className="font-bold ">
          Delivery locations: At the customer's address
        </p>
        <p className="font-bold ">
          Handling and Processing: 2 business days (Monday - Friday)
        </p>
        <p className="font-bold ">
          Order Cut-off Time: 1:00 PM (EST) Eastern Standard Time (New York)
        </p>
        <p className="font-bold ">
          Transit Time: 5 - 7 business days (Monday - Friday)
        </p>
        <p className="font-bold ">
          Total delivery time: Estimated delivery time based on customer
          locations
        </p>
        <p className="font-bold ">
          Total Shipping time: 7 - 9 Business Days (Monday - Friday)
        </p>
      </>,
      " Delivery locations: We ship to both business and personal locations. (Please note, most of our products ship Freight or LTL. We offer this free to the customer with curbside delivery. If you have special requirements or an other than a typical driveway, please make a note on your order, or call (844) 788-2347 for assistance)",
      "For shipments going overseas or to locations like Alaska, Hawaii, or any U.S. territories beyond the mainland, you will receive a shipping estimate via email within 48 hours. If requested during holiday or weekend hours, a representative will respond via email on the next working day. This applies to any delivery needing a ferry or boat. Your order won't be processed until you approve and pay all additional charges. Alaska, Hawaii, Puerto Rico, Guam, U.S. territories are excluded from free shipping",
      "International orders, territories of the U.S. and states outside the contiguous U.S. do not qualify for complimentary standard shipping. We frequently ship to Canada and are delighted to facilitate these orders; nevertheless, it is your responsibility to reach out to our sales representatives to ascertain shipping costs. There may be additional international shipping options available, but please contact us to check their availability. Please note that international orders do not fall under our standard return policy and will be assessed individually, ensuring a tailored approach to each unique situation.",
      "Most items shipped through our standard parcel service can be accelerated for an extra fee, allowing you to reduce shipping time or secure delivery by a specific date. However, it's important to note that this does not include processing time, which may vary depending on the manufacturer's or distributors stock and our on hand stock. Items transported via freight are shipped at the discretion of the LTL or Freight company and therefore, cannot be accelerated any further.",
      "If you submit a request for expedited or overnight shipping after 2 PM Eastern Standard Time, please be aware that your order will be processed and shipped the next business day. To request the availability and cost of expedited shipping, contact our Customer Service team at (844) 788-2347 Monday - Friday 9 - 5 est.",
      "**Please keep in mind that expedited shipping options are still subject to the carrier's restrictions and limitations, which may include unforeseen circumstances such as weather events and natural disasters that could prevent on-time expedited delivery.",
      <>
        <span className="font-bold ">IMPORTANT:</span> Please note that we
        cannot ship to a P.O. Box addresses or Military APOs or Forward
        Operating Bases.
      </>,
      <>
        - In Stock products –
        <span className="font-bold ">Will ship within 48 Hours.</span>
      </>,

      "- Custom Built products – Typically take 4 - 6 weeks and in some cases could be as long as six months, so plan accordingly. Shipping on these items will ship from our facility 24-72 hours after receipt and inspection.",
      "Once your shipment arrives at the local freight terminal, a representative from the transport company will contact you to schedule a delivery appointment. These appointments are typically arranged from Monday through Friday, and you will be given a small window during standard business hours for the delivery. It is crucial that the phone number you provided at the time of ordering is accurate and functional, as this will be the primary means of contacting you.",
      "On the day of delivery, the driver will arrive at your location with a truck equipped with a lift-gate, which will gently lower the appliance to the ground at the edge of your driveway. Due to company policy, the driver is not permitted to move the appliance beyond this point. Please be aware that curbside delivery service does not include setting up or assembling the items, nor does it involve removing any packaging materials or bringing the items inside your home.",
      "Upon delivery, it is essential for you to inspect the shipment and sign a Proof of Delivery Receipt. Carefully check for any visible damage, and if you notice any, make sure to document it on the delivery receipt and take photographs as evidence. You have the right to refuse the delivery if any damage is observed. For any issues related to transport damage, please contact us immediately so we can assist you further.",
      <>
        <p className="font-bold ">VERY IMPORTANT:</p> You MUST inspect the
        package at the time of delivery. If the box has any damage, or if you
        suspect the contents of the box are damaged, please write "PRODUCT
        DAMAGED" clearly on the sheet that the driver will ask you to sign. This
        ensures that Unitedfireplaces.com can easily resolve this issue with the
        shipper. If the item is refused for any reason other than damage, which
        must be clearly noted on the sheet the driver asks you to sign, you may
        be liable for the round trip shipping charges. If you have concerns
        regarding possible damage when your shipment arrives, contact us at
        (844) 788-2347 Monday - Friday 9 - 5 est for assistance.
      </>,

      "Unitedfireplaces.com recommends that ALL products are installed by a licensed installer. Please review all model manuals and installation guide to ensure products are installed correctly. Unitedfireplaces.com is not responsible for any errors in installation or incorrectly purchased products to be used for installation. Manufacturer's guides should always be used to verify required materials and products prior to installation.",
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

const ContactLine = ({ icon, children }) => (
  <div className="flex items-start mb-3">
    <span className="text-gray-500 mt-1 mr-3 shrink-0">{icon}</span>
    <div className="text-gray-700">{children}</div>
  </div>
);

export default function ShippingPolicyPage() {
  return (
    <section className="w-11/12 2xl:w-9/12 mx-auto py-8  md:py-12">
      <Breadcrumb />
      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Shipping Policy
          </h1>
        </header>

        <div className="">
          {shippingPolicyData.map((item, index) => (
            <Section key={index} title={item.title}>
              {/* paragraphs */}
              {item.paragraphs &&
                item.paragraphs.map((p, pIndex) => <p key={pIndex}>{p}</p>)}
            </Section>
          ))}

          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
