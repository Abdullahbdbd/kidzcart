import React from "react";
import Brands from "../Brands/Brands";

const AboutCarts = () => {

  return (
    <div>
      {/* 1sr cart  */}
      <div className="w-11/12 mx-auto bg-[#fdf6f0] flex justify-center pt-30 px-4">
        <div className="max-w-7xl w-full bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
          {/* Left Image */}
          <div className="w-full md:w-1/2 md:h-auto bg-gray-200">
            {/* Placeholder for image */}
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 text-xl font-semibold">
              <img
                className="h-full"
                src="https://dt-lilnest.myshopify.com/cdn/shop/files/grid-banner.jpg?v=1711788104"
                alt=""
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-10">
            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              From Classical To <br /> Modern Playthings For <br /> Every Years
              Of Age!
            </h2>

            <p className="text-gray-500 text-sm mt-4 leading-relaxed">
              We are steadfast in our commitment to producing toys that not only
              meet but also surpass the strictest requirements for safety,
              durability, and creativity. Using quality materials and strict
              testing procedures, our committed staff carefully supervises every
              stage of the production process from concept to fabrication,
              ensuring that every toy not only entertains but also encourages
              healthy play experiences.
            </p>

            {/* Icons Row */}
            <div className="flex items-center gap-6 mt-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-gray-400 text-sm font-semibold">
                <img
                  src="https://dt-lilnest.myshopify.com/cdn/shop/files/A_A_A__1_2.png?v=1711788685&width=100"
                  alt=""
                />
              </div>
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-gray-400 text-sm font-semibold">
                <img
                  src="https://dt-lilnest.myshopify.com/cdn/shop/files/A_A_A__1_1.png?v=1711788685&width=100"
                  alt=""
                />
              </div>
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-gray-400 text-sm font-semibold">
                <img
                  src="https://dt-lilnest.myshopify.com/cdn/shop/files/A_A_A__1.png?v=1711788685&width=100"
                  alt=""
                />
              </div>
            </div>

            {/* Button */}
            <button className="bg-[#f58220] text-white font-semibold px-8 py-3 rounded-lg mt-4 w-fit hover:bg-[#e2731c] transition-colors">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <Brands></Brands>

      {/* 2nd cart  */}
      <div className="w-11/12 mx-auto bg-[#fdf6f0] flex justify-center pt-20 px-4">
        <div className="max-w-7xl w-full bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
          {/* Right Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-10">
            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Everything from Classics to <br /> Unique Selections: <br /> Toys
              for All Ages!
            </h2>

            <p className="text-gray-500 text-sm mt-4 leading-relaxed">
              We place a high value on encouraging children's curiosity and
              creativity, which is why we go above and beyond to provide toys
              that bring happiness, education, and endless hours of fun all the
              while putting our young explorers' and their families' safety and
              happiness first.
            </p>

            {/* Button */}
            <button className="bg-[#f58220] text-white font-semibold px-8 py-3 rounded-lg mt-4 w-fit hover:bg-[#e2731c] transition-colors">
              Explore Now
            </button>
          </div>

          {/* Left Image */}
          <div className="w-full md:w-1/2 md:h-auto bg-gray-200">
            {/* Placeholder for image */}
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 text-xl font-semibold">
              <img
                className="h-full"
                src="https://dt-lilnest.myshopify.com/cdn/shop/files/grid-banner2.jpg?v=1711788220&width=1500"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutCarts;
