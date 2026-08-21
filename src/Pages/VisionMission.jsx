import React, { useEffect, useRef } from "react";

const missionPoints = [
  "To provide quality primary education to every child in our community, regardless of economic background",
  "To create a learning environment built on equality, where no child is treated differently because of their family’s means",
  "To go beyond academics — teaching children to be responsible citizens who value life, kindness, and the environment",
  "To instill compassion for animals and voiceless creatures as a core part of a child’s character, not an afterthought",
  "To extend that same care beyond our classrooms — to the community dogs and animals who share our neighborhood",
  "To nurture confident, capable, good human beings — not just good students",
];

const VisionMission = () => {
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
      id="vision-mission"
      className="flex items-center justify-center px-6 py-20 scroll-mt-24"
    >
      <div className="max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 md:p-14">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-[font1] font-bold text-gray-900 mb-6 text-center">
          Vision &amp; Mission
        </h2>

        {/* Divider */}
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />

        {/* Vision */}
        <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900 mb-4 text-center">
          Our Vision
        </h3>
        <p className="text-lg text-gray-700 font-[font2] leading-relaxed text-center mb-10">
          To raise a generation of children who are not only well-educated, but
          also{" "}
          <span className="text-blue-600 font-semibold">
            kind, responsible, and compassionate
          </span>{" "}
          — toward each other, toward animals, and toward the world they will
          one day inherit.
        </p>

        {/* Mission */}
        <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900 mb-6 text-center">
          Our Mission
        </h3>
        <ul className="space-y-4 text-lg text-gray-700 font-[font2] leading-relaxed text-left">
          {missionPoints.map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default VisionMission;
