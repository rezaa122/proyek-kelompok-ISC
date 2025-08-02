import React, { useState, useEffect } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const links = [
    { name: "Home", link: "#home" },
    { name: "Tentang Kami", link: "#about" },
    { name: "Layanan", link: "#services" },
    { name: "Testimoni", link: "#testimonials" },
    { name: "Kontak", link: "#contact" },
  ];

  // Scroll spy untuk highlight link aktif
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      links.forEach((item) => {
        const section = document.querySelector(item.link);
        if (
          section &&
          section.offsetTop <= scrollPos &&
          section.offsetTop + section.offsetHeight > scrollPos
        ) {
          setActiveLink(item.link.replace("#", ""));
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gray-950/40 backdrop-blur-md border-b border-gray-700 px-4 py-3 flex justify-between items-center">
      {/* Logo dengan glow & animasi */}
      <div className="flex items-center space-x-2 cursor-pointer select-none">
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/50 animate-spin-slow">
          A
        </div>
        <h1 className="text-xl md:text-2xl font-extrabold tracking-wide text-white">
          AstroNova
        </h1>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex space-x-6 text-gray-300 text-sm">
        {links.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            onClick={handleLinkClick}
            className={`relative group transition transform active:scale-95 ${
              activeLink === item.link.replace("#", "")
                ? "text-white"
                : "hover:text-white"
            }`}
          >
            {item.name}
            <span
              className={`absolute left-0 -bottom-1 h-0.5 bg-blue-500 transition-all duration-300 ${
                activeLink === item.link.replace("#", "")
                  ? "w-full"
                  : "w-0 group-hover:w-full"
              }`}
            ></span>
          </a>
        ))}
      </nav>

      {/* CTA button */}
      <a
        href="#contact"
        className="hidden md:inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition transform active:scale-95"
      >
        Konsultasi Gratis
      </a>

      {/* Mobile menu button */}
      <div
        className="md:hidden text-gray-300 cursor-pointer hover:text-white transition transform active:scale-95"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-full bg-gray-900/95 backdrop-blur-md flex flex-col items-center justify-center space-y-8 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {links.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            onClick={handleLinkClick}
            className="text-white text-xl transition transform active:scale-95"
          >
            {item.name}
          </a>
        ))}
      </div>
    </header>
  );
};

export default Header;
