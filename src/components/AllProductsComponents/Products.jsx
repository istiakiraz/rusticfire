import React from "react";
import ProductCard from "../HomePageComponents/ProductCard";
import Filters from "./Filters";
import Sorting from "./Sorting";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { RiSidebarFoldLine } from "react-icons/ri";

export default function Products({ allProducts, filters, setFilters }) {
  // console.log(allProducts);

  // const [sort, setSort] = useState("");

  //  pagination states
  // const [currentPage, setCurrentPage] = useState(1);
  // const itemsPerPage = 9;

  // const applyFilters = () => {
  //   let list = [...allProducts];

  //   // price
  //   list = list.filter((p) => p.price <= filters.price);

  //   // type
  //   if (filters.type.length > 0) {
  //     list = list.filter((p) => filters.type.includes(p.type));
  //   }

  //   // brand
  //   if (filters.brand.length > 0) {
  //     list = list.filter((p) => filters.brand.includes(p.brand));
  //   }

  //   // size
  //   if (filters.size.length > 0) {
  //     list = list.filter((p) => filters.size.includes(p.size));
  //   }

  //   // others
  //   if (filters.others.includes("Free Shipping")) {
  //     list = list.filter((p) => p.hasFreeShipping === true);
  //   }
  //   if (filters.others.includes("In Stock")) {
  //     list = list.filter((p) => p.inStock === true);
  //   }

  //   // sorting
  //   if (sort === "low-high") list.sort((a, b) => a.price - b.price);
  //   if (sort === "high-low") list.sort((a, b) => b.price - a.price);
  //   // if (sort === "a-z") list.sort((a, b) => a.title.localeCompare(b.title));
  //   // if (sort === "z-a") list.sort((a, b) => b.title.localeCompare(a.title));

  //   return list;
  // };

  // const filteredProducts = applyFilters();

  //  pagination calculations
  // const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // const startIndex = (currentPage - 1) * itemsPerPage;
  // const currentProducts = filteredProducts.slice(
  //   startIndex,
  //   startIndex + itemsPerPage
  // );

  // const goToPage = (page) => {
  //   setCurrentPage(page);
  //   window.scrollTo({ top: 0, behavior: "smooth" });
  // };

  return (
    <div className="grid grid-cols-9 min-w-full items-start gap-6">
      {/* mobile sidebar */}
      <div className="flex justify-between col-span-9 items-center lg:hidden ">
        {/* Button to toggle sidebar */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className="flex items-center gap-1">
                <RiSidebarFoldLine color="#E46212E5" className="h-6 w-6" />{" "}
                Filter
              </button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className=" h-9/12 my-auto border-r bg-white p-4"
            >
              <div className=" mt-10 overflow-y-auto">
                <Filters filters={filters} setFilters={setFilters} />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* <div className="mt-1">
          <Sorting sort={sort} setSort={setSort} />
        </div> */}
      </div>

      {/* filters */}
      <div className="col-span-2 hidden lg:block sticky top-28">
        <Filters filters={filters} setFilters={setFilters} />
      </div>

      {/* products + sorting */}
      <div className="col-span-9 lg:col-span-7">
        {/* <div className="hidden lg:block">
          <Sorting sort={sort} setSort={setSort} />
        </div> */}

        {/* product list  */}
        {allProducts?.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-w-full py-20 text-center">
            <p className="text-xl font-semibold text-gray-700">
              No products found
            </p>
            <p className="text-gray-500 mt-1">Try adjusting your filters</p>

            {/* <button
              onClick={() => {
                setFilters({
                  price: 25000,
                  type: [],
                  brand: [],
                  size: [],
                  others: [],
                });
                setCurrentPage(1);
              }}
              className="mt-4 bg-gray-800 text-white px-6 py-2 rounded cursor-pointer hover:bg-gray-900 duration-300"
            >
              Reset Filters
            </button> */}
          </div>
        ) : (
          <>
            {/* products */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-6 lg:mt-4">
              {allProducts?.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>

            {/* pagination */}
            {/* <div className="flex justify-center mt-8 gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
                className=" cursor-pointer disabled:opacity-50"
              >
                <MdKeyboardArrowLeft size={26} />
              </button>

              {[...Array(totalPages)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToPage(idx + 1)}
                  className={`p-1 text-xl cursor-pointer px-3  ${
                    currentPage === idx + 1
                      ? "bg-primary/50 rounded-full   "
                      : ""
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
                className=" cursor-pointer disabled:opacity-50"
              >
                <MdKeyboardArrowRight size={26} />
              </button>
            </div> */}
          </>
        )}
      </div>
    </div>
  );
}
