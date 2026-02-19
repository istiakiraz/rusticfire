import React from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import productImg1 from "../../assets/Img/productImg01.png";
import productImg2 from "../../assets/Img/productImg03.png";
import productImg3 from "../../assets/Img/productImg04.png";
import ProductCard from "../../components/HomePageComponents/ProductCard";

const products = [
  {
    id: "FP001",
    code: "BIF4040EN",
    title: "Superior Fireplace",
    description: '40" Built-In Electric Fireplace',
    brand: "Superior Fireplaces",
    type: "Electric",
    size: "40-60",
    price: 899.99,
    minPrice: 899.99,
    maxPrice: 899.99,
    hasFreeShipping: true,
    inStock: true,
    images: [productImg1, productImg2, productImg3],
    addonCondition: false,
  },
  {
    id: "FP002",
    code: "CF3320WD",
    title: "Stone Comfort Fireplace",
    description: "United Stone Contemporary Low Gas Fireplace",
    brand: "Comfort System",
    type: "Wood",
    size: "30-40",
    price: 12199,
    minPrice: 12199,
    maxPrice: 12199,
    hasFreeShipping: false,
    inStock: true,
    images: [productImg1, productImg2, productImg3],
    addonCondition: true,
  },
  {
    id: "FP003",
    code: "WF5033HB",
    title: "Superior Fireplace",
    description: "Modern Wall Mount Glossy Low Gas Fireplace",
    brand: "Superior Fireplaces",
    type: "Electric",
    size: "20-30",
    price: 11799,
    minPrice: 11799,
    maxPrice: 11799,
    hasFreeShipping: true,
    inStock: true,
    images: [productImg1, productImg2, productImg3],
    addonCondition: false,
  },
  {
    id: "FP004",
    code: "EF6033NX",
    title: "Black Frame Glass Fireplace",
    description: "Sleek Premium Frame Electric Fireplace",
    brand: "Brookwood Stove",
    type: "Electric",
    size: "40-60",
    price: 10139,
    minPrice: 10139,
    maxPrice: 10418,
    hasFreeShipping: false,
    inStock: true,
    images: [productImg1, productImg2, productImg3],
    addonCondition: true,
  },
  {
    id: "FP005",
    code: "HX2233CW",
    title: "Classic Brick Fireplace",
    description: "Vintage Inspired Brick Look Gas Fireplace",
    brand: "Violett",
    type: "Wood",
    size: "30-40",
    price: 9876,
    minPrice: 9876,
    maxPrice: 9876,
    hasFreeShipping: true,
    inStock: false,
    images: [productImg1, productImg2, productImg3],
    addonCondition: false,
  },
  {
    id: "FP006",
    code: "GS7788QL",
    title: "Superior Fireplace",
    description: "Contemporary Smart Low Gas Fireplace",
    brand: "Superior Fireplaces",
    type: "Gas",
    size: "60+",
    price: 9800,
    minPrice: 9500,
    maxPrice: 9800,
    hasFreeShipping: false,
    inStock: true,
    images: [productImg1, productImg2, productImg3],
    addonCondition: true,
  },
];

export default function RecentlyViewPage() {
  return (
    <section className="mx-auto w-11/12 2xl:w-9/12 py-8 md:py-12">
      <Breadcrumb />

      <div className="py-10">
        <header className="flex items-center flex-col mb-10">
          <h1 className="md:text-5xl text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Recently Viewed
          </h1>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
