import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaStar } from "react-icons/fa";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";

// CSS import
import "./FeedBack.css";

// Sample user images
import user1 from "../../assets/woman-1.jpg";
import user2 from "../../assets/man-1.jpg";
import user3 from "../../assets/woman-2.jpg";
import user4 from "../../assets/man-3.jpg";
import user5 from "../../assets/man-2.jpg";
import user6 from "../../assets/man-4.jpg";

const feedbackData = [
  {
    id: 1,
    img: user1,
    name: "Sarah Johnson",
    location: "New York, USA",
    text: "My daughter absolutely loves her new toy! The quality and color are just perfect for her age.",
  },
  {
    id: 2,
    img: user2,
    name: "David Lee",
    location: "London, UK",
    text: "Such adorable toys! My son smiles every time he sees his new plushie. Excellent quality!",
  },
  {
    id: 3,
    img: user3,
    name: "Emma Davis",
    location: "Sydney, AUS",
    text: "I gifted this toy to my niece — she instantly fell in love! Super cute and safe for kids.",
  },
  {
    id: 4,
    img: user4,
    name: "Michael Green",
    location: "Toronto, CA",
    text: "Best gift for kids! My nephew can’t stop playing with it. Definitely buying more!",
  },
  {
    id: 5,
    img: user5,
    name: "Fahim Khan",
    location: "California, USA",
    text: "The quality is unmatched. My kid loves its softness and vibrant colors.",
  },
  {
    id: 6,
    img: user6,
    name: "Ethan Carter",
    location: "Melbourne, AUS",
    text: "Adorable toys and amazing packaging! My son couldn’t stop smiling.",
  },
];

const FeedBack = () => {
  return (
    <div className="bg-[#fff7f0] pb-28 overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mt-16 mb-10 
text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 drop-shadow-md">
        What Our Happy Parents Say
      </h2>

      <Swiper
        effect="coverflow"
        grabCursor
        centeredSlides
        slidesPerView="auto"
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 250,
          modifier: 1,
          slideShadows: false,
        }}
        pagination={{ clickable: true }}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper w-full max-w-7xl mx-auto"
      >
        {feedbackData.map(({ id, img, name, location, text }) => (
          <SwiperSlide key={id} className="!w-[400px] transition-all duration-500 ease-in-out">
            <div className="feedback-card bg-white rounded-3xl p-10 text-center border border-[#ffd8a8]">
              {/* Stars */}
              <div className="flex justify-center mb-5 gap-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-xl" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-xl font-[Comic Neue] leading-relaxed">
                “{text}”
              </p>

              {/* Profile */}
              <div className="mt-8">
                <img
                  src={img}
                  alt={name}
                  className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-[#fff0e6]"
                />
                <h4 className="text-[#ff7b54] font-bold mt-4 text-2xl font-[Fredoka]">{name}</h4>
                <p className="text-gray-500 text-lg">{location}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeedBack;
