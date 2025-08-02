import React from "react";

const Footer = () => (
  <footer className="bg-gray-900/40 backdrop-blur-md text-gray-400 text-center py-4 mt-20 border-t border-gray-700">
    <p className="text-sm">&copy; 2025 AstroNova. All rights reserved.</p>
    <div className="flex justify-center space-x-6 mt-3">
      {["Instagram", "LinkedIn", "GitHub"].map((social, idx) => (
        <a
          key={idx}
          href="#"
          className="hover:text-white transition-colors duration-300 text-sm"
        >
          {social}
        </a>
      ))}
    </div>
  </footer>
);

export default Footer;
