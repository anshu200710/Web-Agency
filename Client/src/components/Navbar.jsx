import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/website" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-sm fixed w-full z-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div onClick={()=> navigate('/')} className="flex items-center space-x-0 z-10">
            <img src={assets.logo_icon} alt="Pixnity" className="h-16 w-auto" />
            <span
              className={`text-xl font-semibold ${
                isOpen ? "text-white" : "text-gray-900"
              }`}
            >
              Pixnity
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-blue-600 font-medium transition"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#"
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button (Animated Hamburger) */}
          <div className="md:hidden relative z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col justify-between w-8 h-6 focus:outline-none group"
            >
              <span
                className={`block h-1 w-full bg-gray-700 rounded transition-transform duration-300 ease-in-out ${
                  isOpen ? "rotate-45 translate-y-2 bg-white" : ""
                }`}
              ></span>
              <span
                className={`block h-1 w-full bg-gray-700 rounded transition-all duration-300 ease-in-out ${
                  isOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`block h-1 w-full bg-gray-700 rounded transition-transform duration-300 ease-in-out ${
                  isOpen ? "-rotate-45 -translate-y-2 bg-white" : ""
                }`}
              ></span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Screen Mobile Menu with Wave Effect */}
      <div
        className={`fixed inset-0 bg-gradient-to-br from-blue-500 to-purple-500 
        flex flex-col justify-center items-center text-white text-lg font-semibold
        transition-all duration-700 ease-in-out origin-top-right
        ${isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
        style={{
          clipPath: isOpen
            ? "circle(150% at 90% 5%)"
            : "circle(0% at 90% 5%)",
          transition: "clip-path 0.7s ease-in-out",
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="py-3 text-2xl hover:scale-110 transition"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href="#"
          className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition"
          onClick={() => setIsOpen(false)}
        >
          Get Started
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
