import React from "react";
import Product from "./Product";

const Products = ({ allData }) => {
  return (
    <>
      <h2
        className="text-4xl md:text-5xl font-extrabold text-center mt-16 mb-10 
                   text-transparent bg-clip-text 
                   bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 drop-shadow-md"
      >
        Popular Toys
      </h2>

      <div className="w-11/12 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
        {allData.map((data) => (
          <Product data={data} key={data.toyId}></Product>
        ))}
      </div>
    </>
  );
};

export default Products;
