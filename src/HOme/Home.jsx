import React, { useEffect, useRef } from "react";
import heroBg from "../assets/hero-bg.svg";
import Welcome from "../Pages/Welcome";
import OurStory from "../Pages/OurStory";
import VisionMission from "../Pages/VisionMission";
import Academics from "../Pages/Academics";
import Different from "../Pages/Different";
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

        {/* Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={heroBg}
            alt="Ganga Valley Public School on the banks of the River Ganga in Rishikesh"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55 z-10" />

        {/* Hero Content */}
        <div
          ref={heroRef}
          className="relative z-20 h-full flex flex-col items-center justify-center text-white text-center px-6"
        >
          {/* Eyebrow */}
          <p className="font-[font2] text-xs md:text-sm font-semibold tracking-[0.4em] uppercase text-sky-200 mb-4">
            Welcome to
          </p>

          {/* Main Heading */}
          <h1 className="font-[font1] font-bold tracking-tight leading-[1.05] text-5xl md:text-7xl lg:text-8xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            Ganga Valley
            <span className="block mt-1 bg-gradient-to-r from-sky-300 via-blue-200 to-purple-300 bg-clip-text text-transparent pb-2">
              Public School
            </span>
          </h1>

          {/* Info Badge */}
          <div className="mt-6 inline-flex items-center gap-3 md:gap-4 bg-white/10 backdrop-blur-md border border-white/25 rounded-full px-5 md:px-7 py-2 md:py-2.5 font-[font2] text-sm md:text-base font-medium text-gray-100 shadow-lg">
            <span>Nursery – Class 5</span>
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            <span>Rishikesh</span>
            <span className="h-1.5 w-1.5 rounded-full bg-purple-300" />
            <span>Since 2004</span>
          </div>

          {/* Animated Divider */}
          <div className="w-28 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mt-7 mb-6 animate-pulse" />

          <p className="max-w-2xl text-base md:text-lg text-gray-100/90 font-[font2] leading-relaxed">
            Where every child learns to{" "}
            <span className="font-bold text-white">read</span>, to{" "}
            <span className="font-bold text-white">think</span>, and to{" "}
            <span className="font-bold text-white">care</span> — quality
            education, equal opportunity, and compassionate citizens on the
            banks of the holy River Ganga.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8 font-[font2]">
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all duration-300 font-bold"
            >
              Admission Enquiry
            </button>
            <button
              onClick={() =>
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full border border-white/60 backdrop-blur-sm hover:bg-white hover:text-gray-900 hover:scale-105 active:scale-95 transition-all duration-300 font-bold"
            >
              Explore Our School
            </button>
          </div>
        </div>

      </section>

      {/* OTHER SECTIONS */}
      <Welcome />
      <OurStory />
      <VisionMission />
      <Academics />
      <Different />
      <Gallary  className='scroll-mt-24' />
      <Testimonial  className='scroll-mt-24' />
      <Contact  className='scroll-mt-24' />

    </div>
  );
};

export default Home;
