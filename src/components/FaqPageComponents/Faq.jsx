import React from "react";
import ContactInfo from "../common/ContactInfo";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

export default function Faq() {
  const axiosPublic = useAxiosPublic();

  // Feature Data Hook
  const { data: faqData, isLoading } = useQuery({
    queryKey: ["faq"],
    queryFn: async () => {
      const res = await axiosPublic.get("/faq");
      return res?.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-500 italic">Loading FAQs...</p>
      </div>
    );
  }

  // Extract the array from the data object
  const faq = faqData?.data || [];

  return (
    <div className="  space-y-16">
      <div className="  space-y-12">
        {faq.length > 0 ? (
          faq.map((item) => (
            <div key={item.id} className="space-y-4">
              {/* Question */}
              <h2 className="text-2xl md:text-3xl font-bold text-[#0f172a]">
                {item.question}?
              </h2>
              {/* Answer */}
              <p className="text-lg text-gray-700 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No questions available at this time.</p>
        )}
      </div>

      <div >
        <ContactInfo />
      </div>
    </div>
  );
}