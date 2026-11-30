import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import SectionTitle from "../Component/SectionTitle";
import { IMAGES } from "../assets/images";

const teachers = [
  {
    name: "Rahul Sir",
    subject: "Maths & EVS Teacher",
    desc: "10+ years of experience teaching young learners with patience and care",
    img: IMAGES.teachers[0],
  },
  {
    name: "Neha Ma’am",
    subject: "English Teacher",
    desc: "Makes learning joyful through stories, rhymes, and activities",
    img: IMAGES.teachers[1],
  },
  {
    name: "Amit Sir",
    subject: "Hindi & Art Teacher",
    desc: "Nurtures creativity and confidence in every child",
    img: IMAGES.teachers[2],
  },
];

const students = [
  { name: "Rohit", grade: "Class 5", img: IMAGES.students[0] },
  { name: "Anjali", grade: "Class 4", img: IMAGES.students[1] },
  { name: "Vikas", grade: "Class 3", img: IMAGES.students[2] },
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
        { x: -teacherWidth, duration: 30, ease: "linear", repeat: -1 }
      );

      // STUDENTS → RIGHT
      studentTween.current = gsap.fromTo(
        studentRef.current,
        { x: -studentWidth },
        { x: 0, duration: 30, ease: "linear", repeat: -1 }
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
    <section id="testimonial" className="py-20 overflow-hidden scroll-mt-24">
      <div className="flex flex-col items-center px-6">
        <SectionTitle
          eyebrow="Our Family"
          title="The People of Ganga Valley"
          sub="The teachers who guide with patience, and the children who make our school what it is."
        />
      </div>

      {/* TEACHERS */}
      <h3 className="font-[font1] text-2xl font-semibold text-ink text-center mb-8">
        Our Caring Teachers
      </h3>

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
              className="card-soft p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left w-[260px] sm:w-[480px]"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-full h-44 sm:w-32 sm:h-32 rounded-xl object-cover shrink-0"
              />
              <div className="mt-4 sm:mt-0 sm:ml-6">
                <h4 className="font-[font1] text-xl font-semibold text-ink">
                  {t.name}
                </h4>
                <p className="font-[font2] font-bold text-river text-sm mt-1">
                  {t.subject}
                </p>
                <p className="font-[font2] text-muted mt-2 text-sm sm:text-base leading-relaxed">
                  {t.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STUDENTS */}
      <h3 className="font-[font1] text-2xl font-semibold text-ink text-center mt-16 mb-8">
        Our Happy Students
      </h3>

      <div
        className="overflow-hidden"
        onMouseEnter={() => studentTween.current.pause()}
        onMouseLeave={() => studentTween.current.resume()}
        onTouchStart={() => studentTween.current.pause()}
        onTouchEnd={() => studentTween.current.resume()}
      >
        <div ref={studentRef} className="flex gap-6 w-max px-6">
          {studentLoop.map((s, i) => (
            <div key={i} className="card-soft p-4 w-[240px] sm:w-[270px] text-center">
              <img
                src={s.img}
                alt={s.name}
                className="w-full h-48 sm:h-56 rounded-xl object-cover"
              />
              <h4 className="font-[font1] mt-4 font-semibold text-lg text-ink">
                {s.name}
              </h4>
              <p className="font-[font2] text-river font-bold">{s.grade}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
