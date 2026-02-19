import { useState } from "react";
import { Link } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { BsDot } from "react-icons/bs";
import AddOns from "./AddOns";

export default function ProductDetails({ product }) {
  const [selectedImage, setSelectedImage] = useState(
    product.gallery[0].file_url
  );

  return (
    <section>
      <div className="relative">
        <motion.img
          key={selectedImage}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          src={selectedImage}
          alt={product?.name}
          className="w-full 2xl:h-[700px] lg:h-[500px] md:h-[400px] rounded-md object-cover"
        />
      </div>

      {/* choose img */}
      <div className="flex justify-center gap-2 p-3">
        {product.gallery.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(img.file_url)}
            className={`w-24 h-14 rounded-md overflow-hidden p-px border-2 transition ${
              selectedImage === img
                ? "border-primary"
                : "border-transparent opacity-60"
            }`}
          >
            <img
              src={img.file_url}
              alt={product.name}
              className="w-full h-full rounded-sm object-cover"
            />
          </button>
        ))}
      </div>

      <div className="xl:hidden block mt-12">
        <AddOns product={product} />
      </div>

      {/* Description Section */}
      <div className="mt-12 text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">
          Description
        </h2>

        {/* Overview */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Overview</h3>
          <p className="text-gray-600">{product?.short_description}</p>
        </div>

        {/* Features */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Features</h3>
          <ul className="space-y-2">
            {Object.entries(product?.features || {}).map(([key, value]) => (
              <li key={key} className="flex items-start gap-2">
                <BsDot className="mt-1" />
                <span>
                  <strong className="capitalize">{key}:</strong> {value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Specifications */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">
            Specifications
          </h3>

          <div className="grid gap-y-3 text-gray-600">
            <p>
              <b>Weight:</b> {product?.specifications?.weight}
            </p>
            <p>
              <b>Height:</b> {product?.specifications?.height}
            </p>
            <p>
              <b>Frame Depth:</b> {product?.specifications?.frame_depth}
            </p>
            <p>
              <b>BTU:</b> {product?.specifications?.btu}
            </p>
          </div>
        </div>

        {/* Manuals — if none, hide */}
        {product?.manuals?.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Manuals
            </h3>
            <ul className="list-disc ml-6 text-gray-600">
              {product.manuals.map((manual, idx) => (
                <li key={idx} className="underline">
                  <Link target="_blank" to={manual}>
                    Manual {idx + 1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
