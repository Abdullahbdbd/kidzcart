import React from "react";
import videoSrc from "../../assets/child-video.mp4";

const VideoSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden rounded-lg mt-40 hidden md:block">
      {/* Video */}
      <video
        src={videoSrc}
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Centered Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black/40">
        <div className="w-[50%]">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            We believe in nurturing imaginations and <br /> creating joy
          </h2>

          <button className="mt-4 bg-orange-500 text-white font-semibold py-2 px-6 rounded-xl hover:bg-black transition-all duration-300">
            Shop From $39.00
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
