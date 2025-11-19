import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  
  return (
    <footer className="bg-gradient-to-r from-pink-100 via-orange-100 to-yellow-100 text-gray-800 border-t border-orange-300 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div>
          <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-500">
            KidzCart
          </h2>
          <p className="mt-3 text-gray-600 leading-relaxed">
            Discover joyful toys for every child — safe, creative, and made to
            inspire fun learning moments.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 ml-3 text-orange-500">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li>
              <a href="/" className="hover:text-orange-500 transition">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-orange-500 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/profile" className="hover:text-orange-500 transition">
                Profile
              </a>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 ml-3 text-orange-500">Legal</h3>
          <ul className="space-y-2 text-gray-700">
            <li>
              <a href="" className="hover:text-orange-500 transition">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="" className="hover:text-orange-500 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="" className="hover:text-orange-500 transition">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 ml-5 text-orange-500">
            Follow Us
          </h3>
          <div className="flex space-x-4 text-2xl ">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1877F2] transition transform hover:scale-110"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E4405F] transition transform hover:scale-110"
            >
              <FaInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1DA1F2] transition transform hover:scale-110"
            >
              <FaTwitter />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF0000] transition transform hover:scale-110"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-orange-200 text-center py-5 text-sm text-gray-600">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-orange-500">KidzCart</span>. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
