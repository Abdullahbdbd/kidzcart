import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import "./Banner.css";

const Banner = () => {
  const slides = [
    {
      bg: "https://i5.walmartimages.com/asr/ce1bd5c0-bdfb-4ea8-9aaa-43d856fadc8c_3.2276cfad422c7d37a13972e6017d02e4.jpeg",
      title: "Fun Has Unlimited Opportunities With Toys Galore!",
      subtitle:
        "A large selection of safe fulfilled toys for both boys and girls.",
      badge: "WHATS NEW",
      color: "#FEB29C",
    },
    {
      bg: "https://s3-pwa-prod.mumzworld.com/media/cGF0aD0lMkZtZWRpYSUyRmNhdGFsb2clMkZwcm9kdWN0JTJGNiUyRjklMkY2OTQyMDUzODU3NzcxLTkuanBnJmZpdD11bmRlZmluZWQ/Babycare%20-%20Backpack%20Water%20Gun%20Toy%20-%20Tiger.jpeg",
      title: "Playtime Perfection: Unleash Your Inner Child.",
      subtitle: "An ideal playing companion for children of all ages.",
      badge: "NEW ARRIVAL",
      color: "#BED0D3",
    },
    {
      bg: "https://d1jqecz1iy566e.cloudfront.net/large/md2514.jpg",
      title: "A World Of Wonder Awaits: Explore Our Toy Wonderland!",
      subtitle:
        "Incredible toys that will astonish and delight children of every age.",
      badge: "EXPLORE",
      color: "#EAC7C0",
    },
  ];

  return (
    <div>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        speed={2000}
        loop={true}
        className="bannerSwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <section
              className="relative w-full"
              style={{ backgroundColor: slide.color }}
            >
              {/* Background image for mobile */}
              <div
                className="absolute inset-0 md:hidden bg-cover bg-center h-auto"
                style={{ backgroundImage: `url(${slide.bg})` }}
              ></div>

              {/* Overlay for readability */}
              <div className="absolute inset-0 bg-black/40 md:hidden"></div>

              {/* Desktop layout */}
              <div className="hidden md:flex max-w-7xl mx-auto flex-row items-center justify-between px-12 py-5">
                {/* Left Text */}
                <div className="md:w-1/2 space-y-5">
                  <button className="badge badge-primary p-3">{slide.badge}</button>
                  <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-gray-700">{slide.subtitle}</p>
                  <button className="inline-block bg-[#E97000] text-white font-bold text-md px-5 py-3 rounded-lg shadow-md hover:bg-[#FF8C00] hover:shadow-lg transition duration-300 mt-4">
                    Shop Now
                  </button>
                </div>

                {/* Right Image */}
                <div className="md:w-1/2 flex justify-end">
                  <img
                    src={slide.bg}
                    alt="Toy"
                    className="w-full max-w-md drop-shadow-xl"
                  />
                </div>
              </div>

              {/* Mobile layout text overlay */}
              <div className="md:hidden relative z-10 max-w-2xl mx-auto text-center px-6 py-20 flex flex-col items-center justify-center">
                <button className="badge badge-primary p-3 mb-4">{slide.badge}</button>
                <h1 className="text-3xl font-extrabold text-white leading-snug mb-2">
                  {slide.title}
                </h1>
                <p className="text-gray-200 mb-4">{slide.subtitle}</p>
                <button className="inline-block bg-[#E97000] text-white font-bold text-md px-5 py-3 rounded-lg shadow-md hover:bg-[#FF8C00] hover:shadow-lg transition duration-300">
                  Shop Now
                </button>
              </div>
            </section>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
