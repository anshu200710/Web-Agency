import React from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonials = [
  {
    name: "Arun Yogi Roopantaran",
    image: "https://manavmandirmission.org/wp-content/uploads/2024/04/MMMT-logo-2.png",
    projectLink: "https://atyourservicepathlab.com/",
    review:
      "They created a professional and functional pathology lab website that is easy for patients to navigate and book services online. The site loads fast and looks great on mobile devices.",
  },
  {
    name: "Royal Jindal Matress",
    image: "https://royaljindalmatress.com/wp-content/uploads/2025/08/logo-for-whitebg.png",
    projectLink: "https://royaljindalmatress.com/",
    review:
      "Our mattress store website was delivered with a clean and modern design, showcasing our products beautifully. The e-commerce setup is smooth and user-friendly for customers.",
  },
  {
    name: "D-mac",
    image: "https://d-mac.in/wp-content/uploads/2025/06/WhatsApp-Image-2025-06-18-at-12.20.37-PM-1024x350.png",
    projectLink: "https://d-mac.in/",
    review:
      "The team built a professional corporate website for our training and consulting business. It's responsive, SEO-optimized, and perfectly represents our brand online.",
  },
  {
    name: "Shusmita Sargam",
    image: "https://ssmakeoverfairy.com/wp-content/uploads/2025/07/WhatsApp_Image_2025-07-19_at_15.03.13-removebg-preview.png",
    projectLink: "https://ssmakeoverfairy.com/",
    review:
      "My makeover studio website is exactly what I envisioned — elegant, fast, and perfect for showcasing my services. Clients can easily reach out through the booking form.",
  },
  {
    name: "Pradeep Kumar",
    image: "https://pradeepkumarofficial.com/wp-content/uploads/2025/08/IMG_2472-Edited-scaled-1-1000x1024.png",
    projectLink: "https://pradeepkumarofficial.com/",
    review:
      "They delivered a sleek and engaging personal brand website that highlights my portfolio and music journey. The design is both professional and visually appealing.",
  },
];

const TestimonialsCarousel = () => {
  return (
    <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 relative">
        <h2 className="text-3xl font-bold text-center mb-10">Client Testimonials</h2>

        {/* Navigation Buttons */}
        <div className="absolute -left-3 top-1/2 z-10 transform -translate-y-1/2">
          <div className="swiper-button-prev-custom bg-white shadow-lg rounded-full p-2 cursor-pointer hover:bg-gray-100">
            <ChevronLeft className="w-5 h-5" />
          </div>
        </div>
        <div className="absolute -right-3 top-1/2 z-10 transform -translate-y-1/2">
          <div className="swiper-button-next-custom bg-white shadow-lg rounded-full p-2 cursor-pointer hover:bg-gray-100">
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          loop={true}
          spaceBetween={20}
          slidesPerView={1.1} // Slight preview of next/prev slides
          breakpoints={{
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 1.6 },
            1024: { slidesPerView: 2.2 },
          }}
          centeredSlides={true}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center text-center max-w-lg mx-auto border border-gray-100 hover:shadow-xl transition">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-blue-500 shadow"
                />
                <h3 className="mt-4 text-lg font-semibold">{t.name}</h3>
                <a
                  href={t.projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center text-blue-600 font-medium hover:underline mt-1"
                >
                  Visit Project <ExternalLink className="w-4 h-4 ml-1" />
                </a>
                <p className="mt-4 text-gray-600 text-sm leading-relaxed">{t.review}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
