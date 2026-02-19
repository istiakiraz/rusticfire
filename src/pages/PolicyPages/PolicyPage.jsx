import Breadcrumb from "@/components/common/Breadcrumb";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useLocation } from "react-router";

export default function PolicyPage() {
  const axiosPublic = useAxiosPublic();
  const location = useLocation();
  const slug = location?.state?.category || "returns-and-refund-policy";

  const { data: policyData, isLoading } = useQuery({
    queryKey: ["policy-content", slug],
    queryFn: async () => {
      const res = await axiosPublic.get(`/dynamic/view/${slug}`);
      return res.data.data;
    },
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64 ">
        <p className="text-gray-500 animate-pulse">Loading Policy...</p>
      </div>
    );
  }

  return (
    <div className="2xl:w-9/12 w-11/12 mx-auto min-h-screen py-10 ">
      <Breadcrumb />

      <div className=" mt-12">
        {/* Title Section  */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold border-b-4 w-fit border-primary  inline-block relative pb-4">
            {policyData?.title}
          </h1>
        </div>

        <article
          className=" 
            [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#0f172a] [&_h2]:mt-10 [&_h2]:mb-4
            [&_p]:text-[17px] [&_p]:leading-relaxed [&_p]:mb-5
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6
            [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6
            [&_li]:mb-2 [&_li]:leading-relaxed
            [&_strong]:text-black [&_strong]:font-bold
            [&_a]:text-primary [&_a]:underline
            
            "
          dangerouslySetInnerHTML={{ __html: policyData?.content }}
        />
      </div>
    </div>
  );
}
