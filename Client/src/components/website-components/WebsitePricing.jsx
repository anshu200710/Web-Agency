import React from "react";
import { CheckCircle, Globe, ShoppingCart, Rocket } from "lucide-react";

// Define pricing plans for basic, standard, and advanced
const pricingPlans = [
  {
    title: "Basic",
    price: "₹4,999",
    icon: <Globe className="w-6 h-6 text-blue-600" />,
    features: [
      "Up to 5 pages",
      "Mobile-friendly",
      "Free theme",
      "Basic SEO",
      "✅ 1 Year Hosting + Domain Included",
    ],
  },
  {
    title: "Standard",
    price: "₹10,999",
    icon: <Rocket className="w-6 h-6 text-purple-600" />,
    features: [
      "Up to 10 pages",
      "Premium theme",
      "Contact form & Blog setup",
      "Speed optimization",
      "Basic SEO",
      "✅ 1 Year Hosting + Domain Included",
    ],
    highlight: true,
  },
  {
    title: "Advanced",
    price: "₹18,999",
    icon: <ShoppingCart className="w-6 h-6 text-pink-600" />,
    features: [
      "Everything in Standard",
      "E-commerce (WooCommerce)",
      "Payment gateway integration",
      "Product upload (up to 30)",
      "Chatbot",
      "Full SEO & speed optimization",
      "✅ 1 Year Hosting + Domain Included",
    ],
  },
];

const extraPlans = [
  {
    title: "Coding Website",
    price: "₹15,999",
    features: [
      "Custom Coding",
      "Unique design tailored to your brand",
      "SEO Optimized",
      "Responsive & Mobile-friendly",
      "Integration with third-party tools",
    ],
  },
  {
    title: "AI Website",
    price: "₹25,999",
    features: [
      "AI-Powered Interactivity",
      "Smart Chatbot Integration",
      "Advanced Analytics",
      "Custom AI Algorithms",
      "Enhanced User Experience",
    ],
  },
];

const WebsitePricing = () => {
  return (
    <section id="pricing" className="relative py-16 md:py-24 bg-gradient-to-r from-blue-50 via-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">💻 WordPress Website Development Pricing</h2>
          <p className="mt-4 text-lg text-gray-600">Choose the package that fits your business needs. 🚀</p>
        </div>

        {/* Pricing Grid for WordPress */}
        <div className="grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-2xl shadow-xl border border-gray-200 flex flex-col justify-between transition-transform transform hover:-translate-y-2 ${
                plan.highlight ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white" : "bg-white"
              }`}
            >
              {/* Title + Icon */}
              <div className="flex items-center gap-3 mb-6">
                {plan.icon}
                <h3 className="text-2xl font-bold">{plan.title}</h3>
              </div>

              {/* Price */}
              <p className={`text-3xl font-extrabold mb-6 ${plan.highlight ? "text-white" : "text-gray-900"}`}>{plan.price}</p>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <CheckCircle className={`w-5 h-5 ${plan.highlight ? "text-white" : "text-green-600"}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className={`mt-auto block text-center px-6 py-3 rounded-xl font-medium shadow-md ${
                  plan.highlight
                    ? "bg-white text-purple-600 hover:bg-gray-100"
                    : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90"
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        {/* Extra Plans (Coding Website & AI Website) */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-extrabold text-gray-900">🚀 Additional Services: Coding & AI Websites</h3>
            <p className="mt-4 text-lg text-gray-600">Choose from our specialized services to take your website to the next level.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {extraPlans.map((plan, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl shadow-xl border border-gray-200 flex flex-col justify-between bg-white transition-transform transform hover:-translate-y-2"
              >
                {/* Title */}
                <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>

                {/* Price */}
                <p className="text-3xl font-extrabold text-gray-900 mb-6">{plan.price}</p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className="mt-auto block text-center px-6 py-3 rounded-xl font-medium shadow-md bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90"
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Extra info */}
        <div className="mt-12 text-center text-gray-700">
          <p>🕒 Timeline: 5–10 working days</p>
          <p>💰 Payment Terms: 50% advance, 50% on delivery</p>
        </div>
      </div>
    </section>
  );
};

export default WebsitePricing;
