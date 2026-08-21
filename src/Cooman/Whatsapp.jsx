import React from "react";
import { PhoneCall, MessageCircle } from "lucide-react";

const WhatsApp = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-[9999]">

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20know%20about%20admissions%20at%20Ganga%20Valley%20Public%20School"
        target="_blank"
        rel="noopener noreferrer"
        className="group bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
      >
        <MessageCircle size={26} />
      </a>

      {/* Call Button */}
      <a
        href="tel:+919876543210"
        className="group bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
      >
        <PhoneCall size={26} />
      </a>

    </div>
  );
};

export default WhatsApp;
