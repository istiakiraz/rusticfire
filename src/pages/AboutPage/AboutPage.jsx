import React from "react";
import { Phone, Clock } from "lucide-react";
import { FaDesktop } from "react-icons/fa";
import { BsDot } from "react-icons/bs";
import Breadcrumb from "../../components/common/Breadcrumb";
import ContactInfo from "../../components/common/ContactInfo";
import { Link } from "react-router";

// fake data

const aboutData = [
  {
    title: "The Start",
    paragraphs: [
      "Born from a desire to bring exceptional, high-quality fireplaces—and later, grills and outdoor living appliances—to homes across our region, Rustic Fire was founded on craftsmanship, safety, and passion.",
      "From the very beginning, our goal has been simple yet powerful: to transform ordinary rooms and backyards into warm, inviting retreats. Every product we feature—whether it’s a fireplace, grill, or fire table—is chosen for its ability to blend beauty and performance. More than just appliances, these pieces become the heart of your home—the places where families gather, laughter echoes, and lifelong memories are made.",
    ],
  },

  {
    title: "Expert Knowledge Worth Your Time",
    paragraphs: [
      "Our small but mighty team of certified technicians brings hands-on installation expertise to every recommendation. Having personally assembled and tested many of the units we sell, they understand the fine details—performance, design, and maintenance—that truly matter.",
      "We focus exclusively on Home & Garden, offering:",
    ],
    offerings: [
      "Indoor & Outdoor Fireplaces",
      "Propane Grills & Modular Outdoor Kitchens",
      "Fire Pits, Fire Tables & Gas Torches",
      "Outdoor Lighting & Ambience Enhancement",
    ],
    afterText:
      "When you consult with us, you’re not just buying a product—you’re gaining access to real-world insights and personalized advice that ensure your new centerpiece performs flawlessly and fits your lifestyle perfectly.",
  },

  {
    title: "Our Customer Care Promise",
    paragraphs: [
      "At Rustic Fire, exceptional service isn’t an option—it’s our foundation.",
      "Our Customer Care Team knows every item in our catalog inside and out. They treat each question—big or small—with genuine respect and professionalism. Whether you need quick guidance or an in-depth walkthrough, we’re here to help.",
    ],
    contacts: [
      {
        icon: <FaDesktop className="w-5 h-5" />,
        text: (
          <>
            <strong>Live Chat & Email Support:</strong> Available 24/7 at{" "}
            <Link
              to="/"
              className="underline hover:text-primary duration-300 ease-in-out font-bold"
            >
              Unitedfireplaces.com
            </Link>
          </>
        ),
      },
      {
        icon: <Phone className="w-5 h-5" />,
        text: (
          <>
            <strong>Phone Support:</strong> (844) 770-2347
          </>
        ),
      },
      {
        icon: <Clock className="w-5 h-5" />,
        text: (
          <>
            <strong>Hours:</strong> Monday - Friday: 9 AM - 5 PM (EST)
          </>
        ),
      },
    ],
    afterText:
      "If you reach us after hours, leave a message—our team will return your call the next business day.",
  },

  {
    title: "Store Hours & Availability",
    paragraphs: [
      <>
        Our online showroom is open 24/7 at{" "}
        <Link
          to="/"
          className="underline hover:text-primary duration-300 ease-in-out font-bold"
        >
          Unitedfireplaces.com
        </Link>
        . For personalized help, use our live chat or email support anytime.
        Phone support is available Monday–Friday, 9 AM–5 PM EST.
      </>,
    ],
  },

  {
    title: "Our Promise For Our Customers",
    paragraphs: [
      <>
        At{" "}
        <Link
          to="/"
          className=" hover:text-primary duration-300 ease-in-out font-bold"
        >
          Rustic Fire
        </Link>
        , we believe a remarkable home begins with warmth—not just from a flame,
        but from genuine care and connection.
      </>,
      "We are proud to be a small, Female Veteran–Family–Owned business, built not on corporate ambition, but on passion and integrity. Our roots are grounded in honesty, hard work, and a sincere desire to help families create spaces that feel alive—places where laughter lingers, stories are shared, and memories glow long after the fire fades.",
      "Unlike big-box retailers or faceless corporations chasing quarterly profits, we treat every customer as part of our extended family. When you reach out to us, you won’t find scripted sales pitches or pressure to “upgrade.” Instead, you’ll meet real people who take the time to listen, understand your vision, and guide you toward the perfect piece that fits your lifestyle and your home—beautifully and authentically",
      "Every fireplace, grill, or outdoor appliance we recommend has been carefully chosen for its quality, safety, and design integrity. We only feature products that we would proudly install in our own homes—because your trust means more to us than any transaction ever could.",
      " Our promise is simple yet unwavering:",
      "To offer exceptional products that inspire warmth and togetherness.",
      "To provide honest guidance grounded in expertise, not sales quotas.",
      "To deliver personalized service that makes every customer feel seen, valued, and cared for.",
      "At Rustic Fire, our mission goes beyond selling fireplaces and outdoor living solutions—it’s about kindling joy, comfort, and connection in every home we touch.",
      "To learn more about our values, safety standards, and customer-first philosophy, please explore the Information section in our website footer. Let us help you turn your space into something extraordinary—a place where the fire never just burns, it belongs.",
    ],
  },
];

// reuseable compo

const Section = ({ title, children }) => (
  <section className="mb-12">
    <h2 className="md:text-2xl text-xl font-bold text-left text-gray-900 mb-2 md:mb-4">
      {title}
    </h2>
    <div className=" text-sm md:text-base max-w-none leading-7 text-gray-700 space-y-4">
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

export default function AboutPage() {
  return (
    <div className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-8 md:mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            About Us
          </h1>
        </header>

        <div className="space-y-12">
          {aboutData.map((item, index) => (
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

              {/* contacts */}
              {item.contacts && (
                <div className="space-y-4 not-prose mt-6">
                  {item.contacts.map((c, cIndex) => (
                    <ContactLine key={cIndex} icon={c.icon}>
                      {c.text}
                    </ContactLine>
                  ))}
                </div>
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
