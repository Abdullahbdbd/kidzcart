import React from "react";
import Marquee from "react-fast-marquee";

const Brands = () => {
  const logos = [
    "https://dt-lilnest.myshopify.com/cdn/shop/files/brand5.png?v=1711781674&width=500",
    "https://dt-lilnest.myshopify.com/cdn/shop/files/brand6.png?v=1711781665&width=500",
    "https://dt-lilnest.myshopify.com/cdn/shop/files/brand1.png?v=1711781699&width=500",
    "https://dt-lilnest.myshopify.com/cdn/shop/files/brand8.png?v=1711781653&width=500",
    "https://dt-lilnest.myshopify.com/cdn/shop/files/brand4.png?v=1711781685&width=500"
  ];

  return (
    <div className="mt-20">
        <Marquee speed={60} gradient={false}>
      {logos.map((logo, index) => (
        <img key={index} src={logo} alt={`Brand ${index}`} className="mx-4" />
      ))}
    </Marquee>
    </div>
  );
};

export default Brands;