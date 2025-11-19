import React from "react";

const Loading = () => {
  return (
   <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#fff7f0] via-[#ffe7d1] to-[#fff7f0]">

      {/* Bouncing toy blocks */}
      <div className="flex space-x-3 mb-6">
        <div className="w-6 h-6 bg-orange-500 rounded-lg animate-bounce delay-75"></div>
        <div className="w-6 h-6 bg-yellow-400 rounded-lg animate-bounce delay-150"></div>
        <div className="w-6 h-6 bg-green-500 rounded-lg animate-bounce delay-200"></div>
        <div className="w-6 h-6 bg-blue-500 rounded-lg animate-bounce delay-300"></div>
        <div className="w-6 h-6 bg-pink-400 rounded-lg animate-bounce delay-400"></div>
      </div>

      {/* Loading text */}
      <p className="text-lg font-bold text-gray-800 animate-pulse">
        Loading your toy world...
      </p>

      {/* Optional extra small dots animation */}
      <div className="flex mt-4 space-x-2">
        <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce delay-75"></span>
        <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce delay-150"></span>
        <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-200"></span>
        <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-300"></span>
      </div>
    </div>
  );
};

export default Loading;
