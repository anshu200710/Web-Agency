import React from "react";

const WebsiteHero = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-50 via-purple-50 to-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Build Fast,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Modern Websites
            </span>{" "}
            That Grow Your Business
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8">
            We design and develop high-performing, user-friendly websites that
            convert visitors into customers — optimized for speed, SEO, and scalability.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-6">
            <a
              href="#pricing"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-lg hover:opacity-90 transition"
            >
              View Pricing
            </a>
            <a
              href="#quote"
              className="px-8 py-4 rounded-2xl border-2 border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
            >
              Get Free Quote
            </a>
          </div>

          {/* What we deliver (Quick chips) */}
          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
            {["Website Design", "E-Commerce", "Performance & SEO", "Maintenance & Support"].map((t) => (
              <span
                key={t}
                className="text-sm px-4 py-2 rounded-full bg-white shadow-md text-gray-700"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-10">
            <div className="px-6 py-4 rounded-xl bg-white shadow-lg text-center">
              <p className="text-3xl font-bold text-blue-600">120+</p>
              <p className="text-gray-500 text-sm">Projects Delivered</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white shadow-lg text-center">
              <p className="text-3xl font-bold text-purple-600">80+</p>
              <p className="text-gray-500 text-sm">Happy Clients</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white shadow-lg text-center">
              <p className="text-3xl font-bold text-pink-600">98%</p>
              <p className="text-gray-500 text-sm">Success Rate</p>
            </div>
          </div>
        </div>

        {/* Right Side Video */}
        <div className="flex-1 max-w-lg mx-auto lg:mx-0">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <video
              src="https://d1jj76g3lut4fe.cloudfront.net/processed/thumb/3N12OnI2VQe5ytzGbv.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebsiteHero;
