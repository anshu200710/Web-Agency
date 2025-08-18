import React from "react";
import { Facebook, Twitter, Linkedin,Github, Mail, Phone } from "lucide-react";


const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-950 to-gray-900 text-gray-300 relative z-10">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-800">
        
        {/* About */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">YourCompany</h3>
          <p className="text-sm leading-relaxed text-gray-400">
            We craft high-quality digital solutions that help businesses grow
            and stand out in the digital world.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">About</a></li>
            <li><a href="#" className="hover:text-white transition">Services</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/website" className="hover:text-white transition">Web Development</a></li>
            <li><a href="#" className="hover:text-white transition">UI/UX Design</a></li>
            <li><a href="#" className="hover:text-white transition">SEO Optimization</a></li>
            <li><a href="#" className="hover:text-white transition">Maintenance</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail size={16} /> info@Pixnity.com</li>
            <li className="flex items-center gap-2"><Phone size={16} /> +91 8882374849</li>
          </ul>
          <div className="flex gap-3 mt-4">
            <a href="https://github.com/anshu200710/" className="p-2 bg-gray-800 hover:bg-blue-600 rounded-full transition"><Github size={16} /></a>
            <a href="#" className="p-2 bg-gray-800 hover:bg-sky-500 rounded-full transition"><Twitter size={16} /></a>
            <a href="https://www.linkedin.com/in/anshu-webdeveloper2007?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="p-2 bg-gray-800 hover:bg-blue-700 rounded-full transition"><Linkedin size={16} /></a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="text-center text-sm py-4 text-gray-500">
        © {new Date().getFullYear()} pixnity. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
