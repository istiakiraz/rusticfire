import React from "react";
import { LiaStoreAltSolid } from "react-icons/lia";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactData = {
  title: "Contact Rustic Fire",
  contacts: [
    {
      icon: <LiaStoreAltSolid className="w-5 h-5 " />,
      text: (
        <>
          <strong>Store Name:</strong> Rustic Fire
        </>
      ),
    },
    {
      icon: <Phone className="w-5 h-5 " />,
      text: (
        <>
          <strong>Phone:</strong> (844) 545-7995 (Mon-Fri, 9 AM - 6 PM EST)
        </>
      ),
    },
    {
      icon: <Mail className="w-5 h-5 " />,
      text: (
        <>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:support@unitedfireplaces.com"
            className="hover:underline hover:text-primary duration-300 ease-in-out "
          >
            support@unitedfireplaces.com
          </a>
        </>
      ),
    },
    {
      icon: <MapPin className="w-5 h-5 " />,
      text: (
        <>
          <strong>Address:</strong> 2810 N Church St #797810, Wilmington,
          Delaware, 19802, United States
        </>
      ),
    },
    {
      icon: <Clock className="w-5 h-5 " />,
      text: (
        <>
          <strong>Support Hours:</strong> Monday - Friday, 9 AM - 6 PM (EST)
        </>
      ),
    },
  ],
};

export default function ContactInfo() {
  return (
    <div>
      <h2 className="md:text-3xl text-2xl font-bold text-gray-800 mb-6 ">
        {contactData.title}
      </h2>

      <ul className="md:space-y-3 space-y-2">
        {contactData.contacts.map((item, index) => (
          <li
            key={index}
            className="flex items-start text-sm md:text-base gap-2 pb-3 "
          >
            <div className="shrink-0   rounded-full">{item.icon}</div>
            <p className="text-gray-700 leading-relaxed ">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
