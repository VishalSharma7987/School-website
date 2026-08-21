import React, { useEffect, useRef } from "react";

const OurStory = () => {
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
      id="about"
      className="flex items-center justify-center px-6 py-20 scroll-mt-24"
    >
      <div className="max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 md:p-14 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-[font1] font-bold text-gray-900 mb-6">
          Our Story
        </h2>

        {/* Divider */}
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />

        {/* Content */}
        <div className="space-y-6 text-lg text-gray-700 font-[font2] leading-relaxed">
          <p>
            Ganga Valley Public School began in{" "}
            <span className="font-semibold text-gray-900">2004</span> with a
            simple but powerful idea: that every child — regardless of their
            family’s income or background — deserves access to good education.
          </p>

          <p>
            We started small: six children, one room, and one modest activity
            hall. What we lacked in infrastructure, we made up for in purpose.
            Over the years, that purpose has shaped everything about who we are.
          </p>

          <p>
            Today, Ganga Valley Public School is a{" "}
            <span className="font-semibold text-gray-900">
              State Board (Uttarakhand)
            </span>{" "}
            primary institution educating{" "}
            <span className="font-semibold">153 children</span> from
            Nursery/Playgroup through Class 5 across five classrooms and an
            activity hall, with a small playground just 15 meters from our
            campus. But we remain, at heart, the same school we were on day one
            — one where the quality of a child’s education is never determined
            by the size of their family’s income.
          </p>

          <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900 pt-4">
            Who We Are
          </h3>

          <p>
            Our classrooms bring together children from every kind of background
            — from well-off families and from families who earn their living one
            day’s wage at a time. Here, they share the same bench, the same
            books, the same lessons, and the same opportunities. This isn’t just
            a policy at Ganga Valley —{" "}
            <span className="text-blue-600 font-semibold">
              it’s our identity
            </span>
            . We believe that equality isn’t something children should read
            about; it’s something they should live, every single day, in the
            classroom.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
