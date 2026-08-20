import React, { useEffect, useRef } from "react";

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    section.style.opacity = 0;
    section.style.transform = "translateY(40px)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.style.transition = "all 0.8s ease-out";
          section.style.opacity = 1;
          section.style.transform = "translateY(0)";
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
  }, []);

  return (
    <section
      ref={sectionRef}
       id='about'
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 md:p-14 text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-[font1] font-bold text-gray-900 mb-6">
          About Our Coaching Institute
        </h2>

        {/* Divider */}
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />

        {/* Content */}
        <div className="space-y-6 text-lg text-gray-700 font-[font2] leading-relaxed">
          <p>
            <span className="font-semibold text-gray-900">
              Bright Future Coaching Institute
            </span>{" "}
            is dedicated to providing quality education for students of
            <span className="font-semibold"> Class 9 to 12</span>, along with
            specialized preparation for <span className="font-semibold">JEE & NEET</span>.
          </p>

          <p>
            Our focus is on building{" "}
            <span className="text-blue-600 font-semibold">strong concepts</span>,
            regular practice, and{" "}
            <span className="text-blue-600 font-semibold">personal attention</span>{" "}
            to every student.
          </p>

          <p className="text-gray-900 font-medium">
            We believe every student has potential, and with the right guidance,
            discipline, and support — success becomes achievable.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
