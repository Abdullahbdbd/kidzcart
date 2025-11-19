import React from "react";
import { toast } from "react-toastify";

const Review = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    toast.success(`${name} your review has been successfully submitted!`)
    e.target.reset();
  };

  return (
    <div className="hero my-20">
      <div className="hero-content flex flex-col lg:flex-row md:gap-x-10">
        
        {/* Left Side Text Section */}
        <div className="md:w-[50%] text-center lg:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800">Try This Toy Now!</h1>
          <p className="text-sm py-6 text-gray-600 max-w-md">
            Experience the fun before you buy! Just fill in your name and email to try this amazing toy now.
            Perfect for kids and collectors alike — enjoy the magic today!
          </p>
        </div>

        {/* Right Side Form */}
        <div className="w-[90%] md:w-[50%] bg-white rounded-3xl shadow-md p-6 mt-6 text-center mx-auto">

      <form onSubmit={handleSubmit} className="space-y-4">
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </fieldset>

        <button
          type="submit"
          className="w-full bg-orange-500 text-white font-semibold py-2 rounded-xl hover:bg-black transition-all duration-300"
        >
          Try Now
        </button>
      </form>
    </div>
      </div>
    </div>
  );
};

export default Review;
