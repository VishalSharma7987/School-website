import React from "react";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import logo from "../assets/logo-gvps.svg";

const quickLinks = [
  { label: "About Us", id: "about" },
  { label: "Vision & Mission", id: "vision-mission" },
  { label: "Academics", id: "academics" },
  { label: "Gallery", id: "gallery" },
  { label: "Admissions", id: "contact" },
];

const Footer = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-river-deep text-white/80">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* School */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Ganga Valley Public School Logo"
              className="h-11 w-11 object-contain"
            />
            <div className="leading-tight">
              <p className="font-[font1] font-semibold text-white text-lg">
                Ganga Valley
              </p>
              <p className="font-[font2] text-[11px] font-bold tracking-[0.2em] uppercase text-white/70">
                Public School
              </p>
            </div>
          </div>
          <p className="font-[font2] leading-relaxed mt-4 text-sm">
            Quality primary education from Nursery to Class 5 on the banks of
            the holy River Ganga, Rishikesh — since 2004.
          </p>
          <p className="font-[font1] italic text-white/90 mt-4 text-sm">
            Quality Education. Equal Opportunity. Compassionate Citizens.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:justify-self-center">
          <h3 className="font-[font1] text-white font-semibold text-lg mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 font-[font2] text-sm">
            {quickLinks.map((link) => (
              <li
                key={link.id + link.label}
                onClick={() => scrollTo(link.id)}
                className="cursor-pointer hover:text-white transition-colors"
              >
                {link.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-[font1] text-white font-semibold text-lg mb-4">
            Get in Touch
          </h3>
          <ul className="space-y-3 font-[font2] text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="shrink-0 mt-0.5" />
              Rishikesh, Uttarakhand
            </li>
            <li className="flex items-start gap-3">
              <Phone size={18} className="shrink-0 mt-0.5" />
              +91 98765 43210
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle size={18} className="shrink-0 mt-0.5" />
              WhatsApp available
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="shrink-0 mt-0.5" />
              Mon – Sat, 8:00 AM – 1:30 PM
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-[font2] text-xs text-white/60">
          <p>© 2026 Ganga Valley Public School. All Rights Reserved.</p>
          <p>Nursery – Class 5 · Uttarakhand State Board</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
