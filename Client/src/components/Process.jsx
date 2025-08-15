import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Lightbulb,
  Code,
  CheckCircle,
  Headphones,
} from "lucide-react";

const steps = [
  {
    icon: <Search className="w-7 h-7 text-white" />,
    title: "Discovery & Requirements",
    description:
      "We start by understanding your goals, audience, and unique needs for the project.",
  },
  {
    icon: <Lightbulb className="w-7 h-7 text-white" />,
    title: "Strategy & Proposal",
    description:
      "We create a tailored strategy with clear milestones and a project roadmap.",
  },
  {
    icon: <Code className="w-7 h-7 text-white" />,
    title: "Development & Design",
    description:
      "Our experts bring your vision to life with cutting-edge design and development.",
  },
  {
    icon: <CheckCircle className="w-7 h-7 text-white" />,
    title: "Testing & Launch",
    description:
      "We rigorously test and ensure your product is flawless before going live.",
  },
  {
    icon: <Headphones className="w-7 h-7 text-white" />,
    title: "Support & Maintenance",
    description:
      "We stay by your side, offering continuous updates and optimizations.",
  },
];

const Process = () => {
  const lineRef = useRef(null);
  const [lineHeight, setLineHeight] = useState("0%");

  useEffect(() => {
    const handleScroll = () => {
      if (!lineRef.current) return;
      const sectionTop = lineRef.current.getBoundingClientRect().top;
      const sectionHeight = lineRef.current.offsetHeight;
      const scrollPercent = Math.min(
        100,
        Math.max(0, ((window.innerHeight - sectionTop) / sectionHeight) * 100)
      );
      setLineHeight(`${scrollPercent}%`);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 py-24">
      {/* Background blobs */}
      <div className="absolute top-[-8rem] left-[-8rem] w-[26rem] h-[26rem] bg-blue-500/20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-8rem] right-[-8rem] w-[26rem] h-[26rem] bg-purple-500/20 blur-[150px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            From idea to launch, our workflow ensures clarity, speed, and quality.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative flex">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 w-[4px] bg-gray-700/50 rounded-full">
            <div
              ref={lineRef}
              className="absolute left-0 top-0 w-full bg-gradient-to-b from-blue-400 to-purple-500 rounded-full"
              style={{
                height: lineHeight,
                transition: "height 0.4s ease-out",
              }}
            ></div>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-20 w-full">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`relative flex flex-col md:flex-row items-center md:items-start gap-6 ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Icon */}
                <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-purple-500/30">
                  {step.icon}
                </div>

                {/* Card */}
                <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl max-w-md text-white hover:bg-white/10 transition">
                  <span className="absolute -top-6 left-4 text-6xl font-bold text-white/10 select-none">
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
