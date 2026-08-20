import React, { useEffect, useRef } from "react";
import Vedio from "./Vedio";
import About from "../Pages/About";
import Gallary from "../Pages/Gallary";
import Testimonial from "../Pages/Testimonial";
import Contact from "../Pages/Contact";

const Home = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    el.style.opacity = 0;
    el.style.transform = "translateY(40px)";

    setTimeout(() => {
      el.style.transition = "all 1s ease-out";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, 200);
  }, []);

  return (
    <div id="home" className="w-full">

      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden">

        {/* Background Video */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Vedio />
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60 z-10" />

        {/* Hero Content */}
        <div
          ref={heroRef}
          className="relative z-20 h-full flex flex-col items-center justify-center text-white text-center px-6"
        >
          <h1 className="text-[8vw] md:text-[3.8vw] font-[font1] uppercase leading-tight tracking-wide">
            Best Coaching
          </h1>

          <h1 className="text-[8vw] md:text-[3.8vw] font-[font1] uppercase leading-tight tracking-wide">
            for
          </h1>

          <h1 className="text-[8vw] md:text-[3.8vw] font-[font1] uppercase leading-tight tracking-wide">
            Class 9–12, JEE & NEET
          </h1>

          {/* Animated Divider */}
          <div className="w-28 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mt-6 mb-6 animate-pulse" />

          <p className="max-w-2xl text-base md:text-lg text-gray-200 font-[font2]">
            Experienced teachers, small batches, and result-oriented teaching
            to help students achieve their goals.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 mt-8">
            <button className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold">
              Book Free Demo
            </button>
            <button className="px-8 py-3 rounded-full border border-white/60 hover:bg-white hover:text-black transition font-semibold">
              Contact Us
            </button>
          </div>
        </div>

      </section>

      {/* OTHER SECTIONS */}
      <About  className='scroll-mt-24' />
      <Gallary  className='scroll-mt-24' />
      <Testimonial  className='scroll-mt-24' />
      <Contact  className='scroll-mt-24' />

    </div>
  );
};

export default Home;
