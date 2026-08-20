import React from "react";
import { PhoneCall, MessageCircle } from "lucide-react";

const WhatsApp = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-[9999]">

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917987693324?text=Hello%20I%20want%20to%20join%20a%20demo%20class"
        target="_blank"
        rel="noopener noreferrer"
        className="group bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
      >
        <MessageCircle size={26} />
      </a>

      {/* Call Button */}
      <a
        href="tel:+917987693324"
        className="group bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
      >
        <PhoneCall size={26} />
      </a>

    </div>
  );
};

export default WhatsApp;
