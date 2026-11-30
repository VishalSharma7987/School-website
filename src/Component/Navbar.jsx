import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo-gvps.svg";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Vision & Mission", id: "vision-mission" },
  { label: "Academics", id: "academics" },
  { label: "Why Us", id: "different" },
  { label: "Gallery", id: "gallery" },
  { label: "Our Family", id: "testimonial" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // highlight the section currently in view
      const pos = window.scrollY + 140;
      let current = "home";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= pos) current = link.id;
      }
      setActive(current);
    };

    handleScroll();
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
        scrolled || menuOpen
          ? "bg-white/90 backdrop-blur-xl shadow-md"
          : "bg-gradient-to-b from-white/60 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3 flex justify-between items-center gap-4">
        {/* LOGO + SCHOOL NAME */}
        <div
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-3 cursor-pointer shrink-0"
        >
          <img
            src={logo}
            alt="Ganga Valley Public School Logo"
            className="h-11 w-11 md:h-12 md:w-12 object-contain drop-shadow"
          />
          <div className="leading-tight">
            <p className="font-[font1] font-semibold text-ink text-base md:text-lg whitespace-nowrap">
              Ganga Valley
            </p>
            <p className="font-[font2] text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase text-river whitespace-nowrap">
              Public School
            </p>
          </div>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-7 font-[font2] font-semibold text-[15px]">
          {navLinks.map((link) => (
            <li
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative cursor-pointer whitespace-nowrap py-1 transition-colors duration-300 ${
                active === link.id ? "text-river" : "text-ink hover:text-river"
              }`}
            >
              {link.label}
              {/* active underline */}
              <span
                className={`absolute left-0 -bottom-0.5 h-0.5 w-full rounded-full bg-marigold origin-left transition-transform duration-300 ${
                  active === link.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </li>
          ))}
        </ul>

        {/* DESKTOP BUTTON */}
        <button
          onClick={() => scrollToSection("contact")}
          className="hidden lg:inline-flex btn-primary !py-2.5 !px-6 whitespace-nowrap shrink-0"
        >
          Admissions
        </button>

        {/* MOBILE MENU ICON */}
        <div className="lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-xl bg-white/80 backdrop-blur shadow text-ink"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg shadow-md absolute top-full left-0 w-full border-t border-line">
          <ul className="flex flex-col items-center gap-1 py-4 font-[font2] font-semibold">
            {navLinks.map((link) => (
              <li
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`cursor-pointer w-full text-center py-2.5 transition-colors ${
                  active === link.id
                    ? "text-river bg-sky-wash"
                    : "text-ink hover:text-river"
                }`}
              >
                {link.label}
              </li>
            ))}
            <li className="pt-3 pb-1">
              <button
                onClick={() => scrollToSection("contact")}
                className="btn-primary !py-2.5 !px-8"
              >
                Admissions
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
