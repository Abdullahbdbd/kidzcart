import React from "react";
import bgImg from '../../assets/subscribe-img.webp'
import { toast } from "react-toastify";

const Subscribe = () => {

    const handleSubscribe=(e)=>{
        e.preventDefault();
        toast.success('Thank you for subscribing! 🎉')
        e.target.reset();
    }
  return (
    <div>
      <div
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bgImg}')`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="relative z-10 text-center py-18 px-4 md:px-0">
          {/* Title */}
          <h2 className="text-white text-2xl md:text-5xl font-[900] leading-tight font-[Fredoka]">
            Discover The Magic Of Toys:
            <br />
            Be Part Of Our Community
          </h2>

          {/* Subtitle */}
          <p className="text-gray-200 mt-6 text-xs md:text-md font-medium">
            Get the newest information delivered right to your email by signing
            up!
          </p>

          {/* Input + Button */}
          <div className="mt-10 flex justify-center">
            <form onSubmit={handleSubscribe} className="flex w-[90%] md:w-[60%] bg-white rounded-full overflow-hidden shadow-xl">
              <input
                type="email"
                required
                placeholder="@ Your email address"
                className="w-full px-6 py-2 md:py-4 text-gray-700 outline-none text-base md:text-lg"
              />
              <button className="bg-[#f58220] px-3 md:px-12 text-white text-sm md:text-lg font-semibold hover:bg-[#d96e17] transition-all ease-in-out duration-300">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
