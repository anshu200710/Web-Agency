import React from "react";
import {
  Globe,
  Smartphone,
  Rocket,
  BarChart,
  Search,
  Megaphone,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: <Globe className="w-8 h-8 text-blue-600" />,
    title: "Website Development",
    link: "website",
    description:
      "Custom, responsive, and high-performance websites to elevate your brand online.",
  },
  {
    icon: <Smartphone className="w-8 h-8 text-purple-600" />,
    title: "Mobile App Development",
    link: "mobile-app",
    description:
      "Cross-platform apps that provide a seamless user experience on any device.",
  },
  {
    icon: <Rocket className="w-8 h-8 text-pink-600" />,
    title: "Startup Digital Launch",
    link: "startup-launch",
    description:
      "From branding to launch campaigns — we take your startup from zero to growth.",
  },
  {
    icon: <BarChart className="w-8 h-8 text-green-600" />,
    title: "Performance Marketing",
    link: "performance-marketing",
    description:
      "ROI-driven ad campaigns to maximize your digital marketing budget.",
  },
  {
    icon: <Search className="w-8 h-8 text-yellow-600" />,
    title: "SEO Optimization",
    link: "seo",
    description:
      "Boost your search rankings with on-page, off-page, and technical SEO.",
  },
  {
    icon: <Megaphone className="w-8 h-8 text-red-600" />,
    title: "Brand Marketing",
    link: "brand-marketing",
    description:
      "Creative strategies to build strong brand presence across digital platforms.",
  },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gray-50 py-20">
      {/* Background gradient blobs */}
      <div className="absolute top-[-8rem] left-[-8rem] w-[20rem] h-[20rem] bg-blue-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-8rem] right-[-8rem] w-[20rem] h-[20rem] bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
              Services
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            From development to marketing — we provide everything your business
            needs to grow digitally.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => navigate(`/${service.link}`)}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition duration-300 border border-gray-100 cursor-pointer"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900">
                {service.title}
              </h3>
              <p className="mt-3 text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
