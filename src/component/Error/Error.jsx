import React from "react";
import { Link } from "react-router";
import { FaHome } from "react-icons/fa";

const Error = () => {
  return (
    <>
    <title>404</title>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-100 via-orange-100 to-yellow-100 text-gray-800">
      <div className="text-center px-6">
        <h1 className="text-[120px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500 leading-none">
          404
        </h1>
        <h2 className="text-3xl font-bold mt-4">Oops! Page Not Found 😢</h2>
        <p className="mt-3 text-gray-600 max-w-md mx-auto">
          The page you’re looking for doesn’t exist or might have been moved.
          Let’s get you back to a fun place!
        </p>
      </div>

      {/* Decorative section */}
      <div className="mt-10">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4076/4076504.png"
          alt="Lost toy illustration"
          className="w-40 opacity-80 animate-bounce"
        />
      </div>

      <Link
        to="/"
        className="mt-10 inline-flex items-center gap-2 bg-orange-400 hover:bg-orange-500 text-white font-semibold !px-4 !py-2 rounded-full shadow-md transition duration-300"
      >
        <FaHome />
        Back to Home
      </Link>
    </div>
    </>
  );
};

export default Error;
