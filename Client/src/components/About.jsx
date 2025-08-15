import React from "react";
import { Users, Target, Award, Briefcase } from "lucide-react";

const About = () => {
  return (
    <section className="bg-gray-900 py-16 px-6">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    {/* Left: Mission & Vision */}
    <div>
      <h2 className="text-4xl font-bold text-white mb-4">
        About <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Pixnity</span>
      </h2>
      <p className="text-lg text-gray-300 mb-6">
        At Pixnity, we transform ideas into stunning digital experiences.
        Our creative team blends innovation, strategy, and technology to 
        help brands stand out in the digital world.
      </p>
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold flex items-center gap-2 text-white">
            <Target className="text-blue-400" /> Our Mission
          </h3>
          <p className="text-gray-400">
            Empower businesses with impactful, user-focused digital solutions.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold flex items-center gap-2 text-white">
            <Award className="text-purple-400" /> Our Vision
          </h3>
          <p className="text-gray-400">
            To be the go-to creative agency for modern, visually striking digital experiences.
          </p>
        </div>
      </div>
    </div>

    {/* Right: Stats */}
    <div className="grid grid-cols-2 gap-6">
      {[
        { icon: <Users className="text-blue-400 w-8 h-8" />, number: "50+", label: "Happy Clients" },
        { icon: <Briefcase className="text-purple-400 w-8 h-8" />, number: "120+", label: "Projects Completed" },
        { icon: <Award className="text-blue-400 w-8 h-8" />, number: "5+", label: "Years Experience" },
        { icon: <Target className="text-purple-400 w-8 h-8" />, number: "99%", label: "Client Satisfaction" }
      ].map((item, i) => (
        <div
          key={i}
          className="p-6 bg-gray-800 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition-transform"
        >
          {item.icon}
          <h4 className="text-2xl font-bold text-white">{item.number}</h4>
          <p className="text-gray-400">{item.label}</p>
        </div>
      ))}
    </div>
  </div>
</section>

  );
};

export default About;
