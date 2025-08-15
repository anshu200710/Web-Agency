import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="relative py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-6 text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-gray-900"
        >
          Let’s Build Your Next <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Big Idea</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
        >
          From design to deployment, we help you bring your vision to life with modern, user-focused digital solutions.
        </motion.p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg transition flex items-center gap-2"
          >
            Book a Free Consultation
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white text-gray-900 border border-gray-300 font-semibold px-8 py-3 rounded-full shadow-sm hover:shadow-md transition flex items-center gap-2"
          >
            Request a Quote
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
