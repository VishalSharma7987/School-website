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
    el.style.transform = "translateY(24px)";

    setTimeout(() => {
      el.style.transition = "opacity 1s ease, transform 1s ease";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, 150);
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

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

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/55 z-10" />

        {/* Hero Content */}
        <div
          ref={heroRef}
          className="relative z-20 h-full flex flex-col items-center justify-center text-white text-center px-6"
        >
          {/* Eyebrow */}
          <p className="font-[font2] text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-white/85 mb-5">
            Welcome to
          </p>

          {/* Main Heading */}
          <h1 className="font-[font1] font-semibold tracking-tight leading-[1.08] text-5xl md:text-7xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            Ganga Valley
            <span className="block mt-1">Public School</span>
          </h1>

          {/* Info Badge */}
          <div className="mt-7 inline-flex items-center gap-3 md:gap-4 bg-white/10 backdrop-blur-md border border-white/25 rounded-full px-5 md:px-7 py-2 md:py-2.5 font-[font2] text-sm md:text-base font-semibold text-white/95 shadow-lg">
            <span>Nursery – Class 5</span>
            <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
            <span>Rishikesh</span>
            <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
            <span>Since 2004</span>
          </div>

          <p className="max-w-2xl text-base md:text-lg text-white/90 font-[font2] leading-relaxed mt-7">
            Where every child learns to read, to think, and to care — quality
            education, equal opportunity, and compassionate citizens on the
            banks of the holy River Ganga.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <button onClick={() => scrollTo("contact")} className="btn-accent">
              Admission Enquiry
            </button>
            <button onClick={() => scrollTo("about")} className="btn-ghost">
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
      <Gallary />
      <Testimonial />
      <Contact />

    </div>
  );
};

export default Home;
