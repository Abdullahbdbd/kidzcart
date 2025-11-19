import React from "react";

const PopularBrands = () => {
  const popularBrands = [
    {
      name: "Puffy Playmates",
      items: 8,
      img: "https://dt-lilnest.myshopify.com/cdn/shop/collections/Category_9.png?v=1712577497",
    },
    {
      name: "Cotton Stuffed",
      items: 16,
      img: "https://dt-lilnest.myshopify.com/cdn/shop/collections/Category_5.png?v=1712577241",
    },
    {
      name: "Cute Plushies",
      items: 15,
      img: "https://dt-lilnest.myshopify.com/cdn/shop/collections/Category_1.png?v=1712577290",
    },
    {
      name: "Fuzzy Friends",
      items: 15,
      img: "https://dt-lilnest.myshopify.com/cdn/shop/collections/Category_2.png?v=1712577320",
    },
    {
      name: "Softy Squad",
      items: 15,
      img: "https://dt-lilnest.myshopify.com/cdn/shop/collections/Category_3.png?v=1712577342",
    },
    {
      name: "Fluffy Fantasy",
      items: 15,
      img: "https://dt-lilnest.myshopify.com/cdn/shop/collections/Category_10_1.png?v=1712577275",
    },
  ];

  return (
    <div className="py-10 bg-[#fff7f0]">
      <h2
        className="text-4xl md:text-5xl font-extrabold text-center mt-16 mb-10 
                  text-transparent bg-clip-text 
                  bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 drop-shadow-md"
      >
        Our Popular Brands
      </h2>
      <div className="flex flex-wrap justify-center gap-14">
        {popularBrands.map((brand, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center w-32"
          >
            <div className="w-40 h-40 rounded-full overflow-hidden mb-2 shadow-md">
              <img
                src={brand.img}
                alt={brand.name}
                className="w-full h-full object-cover 
                 transition-transform duration-300 
                 hover:scale-125 hover:shadow-xl"
              />
            </div>
            <h3 className="font-bold text-gray-800">{brand.name}</h3>
            <p className="text-sm text-gray-500">{brand.items} Items</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularBrands;
