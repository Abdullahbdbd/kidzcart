import React from "react";
import { FaCircle, FaStar } from "react-icons/fa";
import { Link } from "react-router";

const Product = ({ data }) => {
  const { toyId, toyName, rating, availableQuantity, price, pictureURL } = data;

  return (
    <div className="relative bg-[#fff7f0] rounded-3xl shadow-md overflow-hidden w-[275px] mx-auto transition-transform hover:scale-[1.02] duration-300 group">
      {/* Product Image */}
      <div className="relative">
        {/* rating section  */}
        <div className="absolute top-3 left-3 text-black px-2 py-1.5 rounded-xl flex items-center gap-1 shadow-md">
          <FaStar className="text-yellow-500 text-xs drop-shadow-sm" />
          <p className="text-xs font-semibold leading-none">
            {rating}
          </p>
        </div>

        <img
          src={pictureURL}
          alt={toyName}
          className="w-full h-64 bg-white object-contain p-6"
        />
        <hr className="text-gray-200" />
      </div>

      {/* Hover Add to Cart Button */}
      <Link
        to={`/toy/${toyId}`}
        className="
    w-11/12
    absolute top-6/11 left-1/2 -translate-x-1/2 -translate-y-1/2
    bg-orange-500 text-white font-semibold 
    !py-2 px-8 rounded-2xl 
    opacity-0 group-hover:opacity-100 
    translate-y-4 group-hover:translate-y-0
    transition-all duration-300 
    hover:bg-black
    text-center
  "
      >
        View More
      </Link>

      {/* Product Info */}
      <div className="bg-white px-6 py-4 rounded-b-3xl h-full">
        <div className="flex items-center gap-2">
          <FaCircle className="text-green-500 text-[8px]" />
          <p className="text-green-600 text-xs font-semibold">
            In stock{" "}
            <span className="font-bold text-orange-500">{availableQuantity}</span>{" "}
            pcs
          </p>
        </div>

        <h2 className="text-lg text-gray-900 mt-2 font-extrabold"><strong>{toyName}</strong></h2>

        <p className="text-md font-bold text-gray-800 mt-1">${price}</p>
      </div>
    </div>
  );
};

export default Product;
