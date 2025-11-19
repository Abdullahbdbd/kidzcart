import React from "react";
import { useLoaderData, useParams } from "react-router";
import { FaCircle, FaStar } from "react-icons/fa";
import { useState } from "react";
import Review from "./Review";

const ProductDetails = () => {
  const allData = useLoaderData();
  const { id } = useParams();
  const singleData = allData.find((data) => data.toyId == id);
  const {
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    description,
    pictureURL,
    subCategory,
  } = singleData;

  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <>
    <title>{`KidzCart/${toyName} Details`}</title>
      <div className="min-h-screen p-8 flex flex-col items-center">
        <div className="max-w-6xl w-full flex flex-col md:flex-row rounded-3xl shadow-md overflow-hidden p-6">
          {/* Left Side - Product Image */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative bg-[#fefcf9] rounded-3xl shadow-inner p-4">
              {/* Rating Badge */}
              <div className="absolute top-4 left-4 bg-orange-500 px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md">
                <FaStar className="text-yellow-300 text-xs" />
                <span className="text-white text-sm font-semibold">
                  {rating}
                </span>
              </div>

              <img
                src={pictureURL}
                alt="Fluffy Vixen"
                className="rounded-2xl w-[400px] h-[400px] object-contain"
              />
            </div>
          </div>

          {/* Right Side - Product Info */}
          <div className="flex-1 md:ml-10 mt-8 md:mt-0 flex flex-col justify-center">
            {/* Stock */}
            <div className="flex items-center gap-2">
              <FaCircle className="text-green-600 text-xs" />
              <p className="text-green-600 font-semibold text-sm">Low stock</p>
            </div>

            {/* Product Name */}
            <h1 className="text-4xl font-extrabold text-gray-900 mt-1">
              {toyName}
            </h1>

            {/* Product Type */}
            <p className="text-gray-700 mt-3 font-semibold">
              Product Type :
              <span className="font-semibold text-orange-500 ml-1">
                {subCategory}
              </span>
            </p>

            {/* Description */}
            <p className="text-gray-600 mt-2 leading-relaxed max-w-md text-xs">
              {description}
            </p>

            {/* seller information */}
            <p className="text-gray-700 mt-3 font-semibold">
              Seller Name :
              <span className="font-semibold text-orange-500 ml-1">
                {sellerName}
              </span>
            </p>

            <p className="text-gray-700 mt-3 font-semibold">
              Seller Email :
              <span className="font-semibold text-orange-500 ml-1">
                {sellerEmail}
              </span>
            </p>

            {/* Price */}
            <div className="mt-6">
              <p className="text-xl font-bold text-gray-900">Price: ${price}</p>
              <p className="text-gray-500 mt-1 text-sm">Sub total</p>
              <p className="text-gray-800 font-semibold">$ {price}</p>
            </div>

            {/* Quantity + Buttons */}
            <div className="mt-6 flex items-center gap-2">
              <button
                onClick={decreaseQty}
                className="bg-gray-200 text-gray-800 w-8 h-8 rounded-md font-bold hover:bg-gray-300"
              >
                -
              </button>
              <p className="text-gray-800 font-semibold">{quantity}</p>
              <button
                onClick={increaseQty}
                className="bg-gray-200 text-gray-800 w-8 h-8 rounded-md font-bold hover:bg-gray-300"
              >
                +
              </button>

              {/* Add to Cart */}
              <button className="w-full bg-black text-white px-8 py-2 rounded-full font-semibold ml-4 hover:bg-gray-900 transition">
                Add To Cart
              </button>
            </div>

            {/* Buy Now */}
            <button className="bg-orange-500 text-white font-semibold px-8 py-2 rounded-full mt-4 hover:bg-orange-600 transition">
              Buy It Now
            </button>
          </div>
        </div>
      <Review></Review>
      </div>

    </>
  );
};

export default ProductDetails;
