import React, { useEffect, useRef } from "react";

const Academics = () => {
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
      { threshold: 0.2 }
    );

    observer.observe(section);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="academics"
      className="flex items-center justify-center px-6 py-20 scroll-mt-24"
    >
      <div className="max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 md:p-14 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-[font1] font-bold text-gray-900 mb-6">
          Academics
        </h2>

        {/* Divider */}
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />

        {/* Content */}
        <div className="space-y-6 text-lg text-gray-700 font-[font2] leading-relaxed">
          <p>
            Ganga Valley Public School follows the{" "}
            <span className="font-semibold text-gray-900">
              Uttarakhand State Board curriculum
            </span>
            , offering structured, quality primary education from
            Nursery/Playgroup through Class 5.
          </p>

          <p>
            Our academic approach balances strong foundational learning —
            literacy, numeracy, and core subjects — with something equally
            important:{" "}
            <span className="text-blue-600 font-semibold">character</span>. We
            believe a child’s early years should build not just knowledge, but
            values that last a lifetime. Alongside their regular curriculum,
            students are gently guided in life skills, environmental awareness,
            and responsible citizenship, so that what they learn in the
            classroom shapes how they live outside it.
          </p>

          <p>
            Small class sizes allow our teachers to give every child individual
            attention, ensuring no student is left behind — academically or
            personally.
          </p>

          <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900 pt-4">
            Learning Without the Burden
          </h3>

          <p>
            We are mindful that childhood shouldn’t feel like a weight to carry
            — quite literally. Rather than long, rigid hours of sitting still at
            a single desk with heavy schoolbags, our approach makes room for
            movement, breaks, and activity through the day, alongside focused
            academic learning. We believe a child learns best when they are not
            exhausted, anxious, or overloaded — so alongside strong academics,
            we pay close attention to each child’s{" "}
            <span className="text-blue-600 font-semibold">
              mental wellbeing
            </span>
            , making sure school feels like a place they want to be, not one
            they need to endure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Academics;
