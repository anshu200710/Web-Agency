import React from "react";
import { ArrowRight } from "lucide-react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white flex items-center min-h-screen">
      {/* Gradient blobs */}
      <div className="absolute top-[-8rem] left-[-8rem] w-[26rem] h-[26rem] bg-blue-500/30 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-8rem] right-[-8rem] w-[26rem] h-[26rem] bg-purple-500/30 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16 relative z-10">
        
        {/* Left content */}
        <div className="flex-1 text-center md:text-left animate-fadeInUp">
          {/* Pill Tagline */}
          <span className="inline-block px-4 py-1 mb-4 sm:px-5 sm:py-1.5 text-sm sm:text-base font-medium text-blue-700 bg-blue-100 rounded-full shadow-sm tracking-wide">
            🚀 Digital Solutions for Growth
          </span>

          {/* Main Heading */}
          <h1 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            We Build, Market & <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Grow Your Brand Online
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-600 max-w-xl mx-auto md:mx-0">
            From websites to mobile apps, SEO to performance marketing — Pixnity
            delivers end-to-end digital solutions that help startups & businesses
            scale faster.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#services"
              className="px-6 sm:px-7 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform duration-200"
            >
              Get Started <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="px-6 sm:px-7 py-3 border border-gray-300 text-gray-800 rounded-lg font-semibold hover:border-gray-400 hover:shadow-md transition-all duration-200"
            >
              Our Work
            </a>
          </div>
        </div>

        {/* Right visual with floating animation */}
        <div className="flex-1 flex justify-center animate-float">
          <img
            src={assets.hero}
            alt="Digital Solutions Illustration"
            className="w-[80%] max-w-[380px] sm:max-w-[420px] md:max-w-[480px] drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
