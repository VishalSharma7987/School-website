import React, { useEffect, useRef } from "react";

const Welcome = () => {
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
      id="welcome"
      className="flex items-center justify-center px-6 py-20 scroll-mt-24"
    >
      <div className="max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 md:p-14 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-[font1] font-bold text-gray-900 mb-4">
          Welcome to Ganga Valley Public School
        </h2>
        <p className="text-xl md:text-2xl text-blue-600 font-[font1] font-semibold mb-6">
          Where Every Child Learns to Read, to Think, and to Care
        </p>

        {/* Divider */}
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />

        {/* Content */}
        <div className="space-y-6 text-lg text-gray-700 font-[font2] leading-relaxed">
          <p>
            Nestled in the serene surroundings of{" "}
            <span className="font-semibold text-gray-900">Rishikesh</span> at the
            bank of the holy River Ganga (Ganges), Ganga Valley Public School is
            a primary school dedicated to nurturing young minds from{" "}
            <span className="font-semibold">Nursery to Class 5</span>. For 22
            years, we have grown from a single activity hall and six students
            into a warm, close-knit community of{" "}
            <span className="font-semibold">153 children</span> across five
            classrooms — but our founding belief has never changed: every child
            deserves quality education, regardless of where they come from.
          </p>

          <p>
            At Ganga Valley, learning goes beyond textbooks. Our classrooms are
            shared spaces of{" "}
            <span className="text-blue-600 font-semibold">
              equality, kindness, and compassion
            </span>{" "}
            — where children from all walks of life sit on the same bench, and
            where gentle, well-cared-for rescued dogs roam freely alongside
            them, teaching lessons no book ever could.
          </p>

          <p className="text-gray-900 font-medium">
            Quality Education. Equal Opportunity. Compassionate Citizens.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
