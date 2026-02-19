import React, { useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";
import { ChevronDown } from "lucide-react";
import { TiStarFullOutline } from "react-icons/ti";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function ProductReviews({ product }) {
  console.log(product.reviews.list);

  const [openRating, setOpenRating] = useState(true);
  const [openTopics, setOpenTopics] = useState(true);

  const COLORS = ["#facc15", "#919eab"];

  const averageRating = product.reviews.summary.average_rating;
  const totalReviews = product.reviews.summary.total_reviews;

  const remainRating = 5 - averageRating;

  const pieData = [
    { name: "Completed", value: 5 },
    { name: "Remaining", value: remainRating },
  ];

  // demo data
  const reviews = [
    {
      id: 1,
      name: "Darnell Steward",
      rating: 5,
      text: "This is an incredible product I have.",
      likes: 90,
      dislikes: 6,
      date: "Mar 14, 2024",
    },
  ];

  return (
    <section className=" py-14  rounded-2xl ">
      <h2 className="text-2xl font-semibold mb-8 text-gray-900">
        Product Reviews
      </h2>

      <div className=" flex flex-col  mb-10 md:gap-10">
        {/*  rating*/}

        <div className="flex  items-center gap-10 justify-between mb-6 md:mb-10 ">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            {/*  pie chart rating --- */}
            <div className="flex items-center  gap-4">
              <div style={{ width: 140, height: 140, position: "relative" }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      startAngle={90}
                      endAngle={450}
                      innerRadius="70%"
                      outerRadius="85%"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                {/* center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-gray-900">
                    {averageRating}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex text-yellow-400 mb-1">
                  {Array.from({ length: 5 }).map((_, i) =>
                    i < Math.floor(averageRating) ? (
                      <FaStar key={i} />
                    ) : (
                      <FaRegStar key={i} />
                    )
                  )}
                </div>
                <p className="text-sm text-gray-500">
                  from {totalReviews.toLocaleString()} reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* product review */}
        <div className="space-y-6">
          {product.reviews.list.map((r) => (
            <div
              key={r.id}
              className="border-b border-dashed border-gray-400 pb-4 last:border-none"
            >
              <div className="flex items-center gap-2 mb-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) =>
                  i < r.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                )}
              </div>

              <div className="mb-4">
                <p className="text-gray-700 text-base font-semibold">
                  {r.comment}
                </p>
                <span className="text-sm text-gray-700">{r.date}</span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
                    {r.user.charAt(0)}
                  </div>
                  <span className="font-bold">{r.user}</span>
                </div>

                {/* <div className="flex gap-4 mt-3">
                        <button className="flex items-center gap-1 bg-white p-2 rounded text-gray-600 hover:text-primary">
                          <AiOutlineLike /> {r.likes}
                        </button>
                        <button className="flex items-center gap-1 bg-white p-2 rounded text-gray-600 hover:text-red-500">
                          <AiOutlineDislike /> {r.dislikes}
                        </button>
                      </div> */}
              </div>
            </div>
          ))}
        </div>

        {/* <div className="space-y-3 hidden w-full">
          {[5, 4, 3, 2, 1].map((star, i) => {
            const counts = [2023, 60, 28, 4, 0];
            const width = (counts[i] / 2023) * 100;
            return (
              <div key={star}>
                <span className=" flex items-center gap-1">
                  {star}.0
                  <TiStarFullOutline color="gold" size={20} />
                </span>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex-1 h-2 bg-gray-500 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-black rounded-full"
                      style={{ width: `${width}%` }}
                    ></div>
                  </div>
                  <span className="w-10 text-xs text-gray-500">
                    {counts[i]}
                  </span>
                </div>
              </div>
            );
          })}
        </div> */}
      </div>

      {/*  Filters & Reviews */}
      <div className="hidden col-span-2">
        {/* Filters */}
        <div className="flex flex-col  gap-6 md:items-start mb-8">
          {/* Rating & Topics Filter */}
          <div className="border border-dashed  border-gray-400 rounded-lg p-4 w-full md:w-1/3 ">
            <div className="border-b border-dashed border-gray-400 pb-3">
              <button
                onClick={() => setOpenRating(!openRating)}
                className="flex justify-between w-full items-center text-gray-800 font-medium"
              >
                Reviews Filter
                <ChevronDown
                  className={`transition-transform cursor-pointer duration-300  ${
                    openRating ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
            {openRating && (
              <div className="mt-3 space-y-1  text-sm  text-gray-600">
                <p className="font-medium text-gray-800 text-base">Rating</p>
                {[5, 4, 3, 2, 1].map((star) => (
                  <label key={star} className="flex items-center gap-2">
                    <input type="checkbox" className="accent-primary" />
                    <TiStarFullOutline color="gold" size={20} /> {star}
                  </label>
                ))}
              </div>
            )}

            <div className="border-b border-dashed border-gray-400  my-4"></div>

            <div>
              <button
                onClick={() => setOpenTopics(!openTopics)}
                className="flex justify-between w-full items-center text-gray-800 font-medium text-base"
              >
                Review Topics
                <ChevronDown
                  className={`transition-transform cursor-pointer duration-300 ${
                    openTopics ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openTopics && (
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  {[
                    "Product Quality",
                    "Customer Service",
                    "Product Price",
                    "Shipment",
                    "Match with Description",
                  ].map((topic) => (
                    <label key={topic} className="flex items-center gap-2">
                      <input type="checkbox" className="accent-primary" />
                      {topic}
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* review List */}

          <Tabs defaultValue="all" className="w-full ">
            {/* tab btn */}
            <TabsList className="flex flex-wrap!  gap-4  bg-secondary w-full mb-12">
              <TabsTrigger
                className="px-1! py-6! text-[11px]  border-gray-600 rounded-md duration-300  cursor-pointer md:text-sm font-medium  border"
                value="all"
              >
                All Reviews
              </TabsTrigger>
              <TabsTrigger
                className="px-1! py-6! text-[11px]  border-gray-600 rounded-md duration-300  cursor-pointer md:text-sm font-medium  border"
                value="media"
              >
                With Photo & Video
              </TabsTrigger>
              <TabsTrigger
                className="px-1! py-6! text-[11px]  border-gray-600 rounded-md duration-300  cursor-pointer md:text-sm font-medium  border"
                value="desc"
              >
                With Description
              </TabsTrigger>
            </TabsList>

            {/*  all reviews   */}
            <TabsContent value="all">
              <div className="space-y-6">
                {reviews.map((r) => (
                  <div
                    key={r.id}
                    className="border-b border-dashed border-gray-400 pb-4 last:border-none"
                  >
                    <div className="flex items-center gap-2 mb-1 text-yellow-400">
                      {Array.from({ length: 5 }).map((_, i) =>
                        i < r.rating ? (
                          <FaStar key={i} />
                        ) : (
                          <FaRegStar key={i} />
                        )
                      )}
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-700 text-base font-semibold">
                        {r.text}
                      </p>
                      <span className="text-sm text-gray-700">{r.date}</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
                          {r.name.charAt(0)}
                        </div>
                        <span className="font-bold">{r.name}</span>
                      </div>

                      <div className="flex gap-4 mt-3">
                        <button className="flex items-center gap-1 bg-white p-2 rounded text-gray-600 hover:text-primary">
                          <AiOutlineLike /> {r.likes}
                        </button>
                        <button className="flex items-center gap-1 bg-white p-2 rounded text-gray-600 hover:text-red-500">
                          <AiOutlineDislike /> {r.dislikes}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* with photo and video */}
            <TabsContent value="media">
              <div className="w-full flex justify-center">
                <div className="w-full md:w-2/3 lg:w-1/2">
                  <div className="aspect-video bg-black rounded-lg overflow-hidden shadow">
                    {/* demo video */}
                    <iframe
                      src="https://www.youtube.com/embed/bKdk0d_5ck0?si=TGt51Dl6yVxFCROx"
                      title="Demo Video"
                      className="w-full h-full"
                      allowFullScreen
                    ></iframe>
                  </div>

                  <p className="text-center mt-3 text-sm text-gray-600">
                    Demo customer video review
                  </p>
                </div>
              </div>
            </TabsContent>

            {/*  with description */}
            <TabsContent value="desc">
              <div className="bg-gray-100 border p-5 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-2">
                  Customer Description
                </h3>
                <p className="leading-relaxed text-gray-700">
                  This is a demo long description. Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit. Nulla facilisi. Proin bibendum,
                  nisl sed placerat feugiat, erat lacus consequat nulla, sed
                  facilisis velit lorem quis metus. Sed viverra arcu non elit
                  ultricies convallis. Curabitur sed nulla vitae elit porttitor
                  eleifend.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
