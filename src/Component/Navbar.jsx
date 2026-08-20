import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo3.png"

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 50);
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false); // close menu on click
  };

  return (
    <nav
     className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${
    scrolled ? "bg-white/70 backdrop-blur-xl shadow-md" : "bg-transparent"
  }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <img
  onClick={() => scrollToSection("home")}
  className="cursor-pointer h-10 md:h-12 w-auto object-contain"
  src={logo}
  alt="Bright Future Logo"
/>
        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-8 font-[font1]">
          <li
            onClick={() => scrollToSection("home")}
            className="cursor-pointer hover:text-indigo-600"
          >
            Home
          </li>
          <li
            onClick={() => scrollToSection("about")}
            className="cursor-pointer hover:text-indigo-600"
          >
            About
          </li>
          <li
            onClick={() => scrollToSection("gallery")}
            className="cursor-pointer hover:text-indigo-600"
          >
            Gallery
          </li>
          <li
            onClick={() => scrollToSection("testimonial")}
            className="cursor-pointer hover:text-indigo-600"
          >
            Testimonial
          </li>
          <li
            onClick={() => scrollToSection("contact")}
            className="cursor-pointer hover:text-indigo-600"
          >
            Contact
          </li>
        </ul>

        {/* DESKTOP BUTTON */}
        <button
          onClick={() => scrollToSection("contact")}
          className="hidden md:block bg-indigo-600 text-white px-5 py-2 rounded-full"
        >
          Book Demo
        </button>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-lg shadow-md absolute top-full left-0 w-full">
          <ul className="flex flex-col items-center gap-6 py-6 font-[font2]">
            <li
              onClick={() => scrollToSection("home")}
              className="cursor-pointer hover:text-indigo-600"
            >
              Home
            </li>
            <li
              onClick={() => scrollToSection("about")}
              className="cursor-pointer hover:text-indigo-600"
            >
              About
            </li>
            <li
              onClick={() => scrollToSection("gallery")}
              className="cursor-pointer hover:text-indigo-600"
            >
              Gallery
            </li>
            <li
              onClick={() => scrollToSection("testimonial")}
              className="cursor-pointer hover:text-indigo-600"
            >
              Testimonial
            </li>
            <li
              onClick={() => scrollToSection("contact")}
              className="cursor-pointer hover:text-indigo-600"
            >
              Contact
            </li>
            <li>
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-indigo-600 text-white px-6 py-2 rounded-full"
              >
                Book Demo
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
