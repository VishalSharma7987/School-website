import React, { useEffect, useRef } from "react";
import gsap from "gsap";



const teachers = [
  {
    name: "Rahul Sir",
    subject: "Maths & EVS Teacher",
    desc: "10+ years of experience teaching young learners with patience and care",
    img: "https://picsum.photos/300/300?1",
  },
  {
    name: "Neha Ma’am",
    subject: "English Teacher",
    desc: "Makes learning joyful through stories, rhymes, and activities",
    img: "https://picsum.photos/300/300?2",
  },
  {
    name: "Amit Sir",
    subject: "Hindi & Art Teacher",
    desc: "Nurtures creativity and confidence in every child",
    img: "https://picsum.photos/300/300?3",
  },
];

const students = [
  { name: "Rohit", percent: "Class 5", img: "https://picsum.photos/300/400?11" },
  { name: "Anjali", percent: "Class 4", img: "https://picsum.photos/300/400?12" },
  { name: "Vikas", percent: "Class 3", img: "https://picsum.photos/300/400?13" },
];

// repeat the short lists enough times that each row is always wider than the
// screen — otherwise the infinite loop shows an empty gap on wrap
const REPEAT = 4;
const teacherLoop = Array(REPEAT).fill(teachers).flat();
const studentLoop = Array(REPEAT).fill(students).flat();

const Testimonial = () => {
  const teacherRef = useRef(null);
  const studentRef = useRef(null);

  const teacherTween = useRef(null);
  const studentTween = useRef(null);

  useEffect(() => {
    // (re)build both marquees; called again on resize so the loop distance
    // always matches the current card layout (mobile vs desktop)
    const build = () => {
      teacherTween.current?.kill();
      studentTween.current?.kill();
      gsap.set([teacherRef.current, studentRef.current], { x: 0 });

      const teacherWidth = teacherRef.current.scrollWidth / REPEAT;
      const studentWidth = studentRef.current.scrollWidth / REPEAT;

      // TEACHERS → LEFT
      teacherTween.current = gsap.fromTo(
        teacherRef.current,
        { x: 0 },
        {
          x: -teacherWidth,
          duration: 25,
          ease: "linear",
          repeat: -1,
        }
      );

      // STUDENTS → RIGHT
      studentTween.current = gsap.fromTo(
        studentRef.current,
        { x: -studentWidth },
        {
          x: 0,
          duration: 25,
          ease: "linear",
          repeat: -1,
        }
      );
    };

    build();
    window.addEventListener("resize", build);
    return () => {
      window.removeEventListener("resize", build);
      teacherTween.current?.kill();
      studentTween.current?.kill();
    };
  }, []);

  return (
    <section id='testimonial' className="py-16 overflow-hidden scroll-mt-24">
      {/* TEACHERS */}
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Caring Teachers
      </h2>

      <div
        className="overflow-hidden"
        onMouseEnter={() => teacherTween.current.pause()}
        onMouseLeave={() => teacherTween.current.resume()}
        onTouchStart={() => teacherTween.current.pause()}
        onTouchEnd={() => teacherTween.current.resume()}
      >
        <div ref={teacherRef} className="flex gap-6 w-max px-6">
          {teacherLoop.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left w-[260px] sm:w-[500px]"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-full h-44 sm:w-32 sm:h-32 rounded-xl object-cover shrink-0"
              />
              <div className="mt-4 sm:mt-0 sm:ml-6">
                <h3 className="text-xl font-semibold">{t.name}</h3>
                <p className="text-indigo-600">{t.subject}</p>
                <p className="text-gray-600 mt-2 text-sm sm:text-base">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STUDENTS */}
      <h2 className="text-3xl font-bold text-center mt-20 mb-10">
        Our Happy Students
      </h2>

      <div
        className="overflow-hidden"
        onMouseEnter={() => studentTween.current.pause()}
        onMouseLeave={() => studentTween.current.resume()}
        onTouchStart={() => studentTween.current.pause()}
        onTouchEnd={() => studentTween.current.resume()}
      >
        <div ref={studentRef} className="flex gap-6 w-max px-6">
          {studentLoop.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-4 w-[240px] sm:w-[280px] text-center"
            >
              <img
                src={s.img}
                alt={s.name}
                className="w-full h-48 sm:h-56 rounded-xl object-cover"
              />
              <h4 className="mt-4 font-semibold text-lg">{s.name}</h4>
              <p className="text-indigo-600 font-bold text-xl">
                {s.percent}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
