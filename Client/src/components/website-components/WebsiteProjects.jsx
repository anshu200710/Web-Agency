import React from "react";
import { assets } from "../../assets/assets";

const projects = [
  {
    title: "E-Commerce Website",
    description: "A fully functional e-commerce platform with a user-friendly design.",
    image: assets.two,
    technologies: ["Mern Stack"],
    link: "https://forever-frontend-inky-chi.vercel.app/", // Replace with the link to the live project
  },
  {
    title: "Corporate Website",
    description: "A corporate website with a clean design and advanced SEO features.",
    image: "https://atyourservicepathlab.com/wp-content/uploads/2025/06/FULL-BODY-BLOOD-TEST-in-DELHI-NCR-1-copy-2-e1750674460354-1024x277.png",
    technologies: ["Wordpress + Elementor"],
    link: "https://atyourservicepathlab.com/", // Replace with the link to the live project
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio website showcasing the developer's work and achievements.",
    image: assets.one,
    technologies: ["Wordpress + Elementor + Custom Coding"],
    link: "https://pradeepkumarofficial.com/", // Replace with the link to the live project
  },
  // Add more projects as needed
];

const Websiteprojects = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-8">
          Our Recent Projects
        </h2>

        {/* Projects Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />

              {/* Project Details */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-sm px-3 py-1 bg-blue-100 text-blue-800 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Call to Action */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl text-center hover:opacity-90"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Websiteprojects;
