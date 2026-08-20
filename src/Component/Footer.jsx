import React from "react";
import { MapPin, Phone, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Institute Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Bright Future Coaching Institute
          </h3>
          <p className="flex items-center gap-2">
            <MapPin size={18} /> Andheri West, Mumbai
          </p>
          <p className="flex items-center gap-2 mt-2">
            <Phone size={18} /> 9876543210
          </p>
          <p className="flex items-center gap-2 mt-2">
            <MessageCircle size={18} /> WhatsApp Available
          </p>
        </div>

        {/* Quick Message */}
        <div className="md:text-center">
          <p className="text-gray-400">
            Helping students achieve excellence in
            <br />
            Class 9–12, JEE & NEET preparation.
          </p>
        </div>

        {/* Copyright */}
        <div className="md:text-right">
          <p className="text-sm text-gray-400">
            © 2025 Bright Future Coaching
          </p>
          <p className="text-sm text-gray-400">
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
