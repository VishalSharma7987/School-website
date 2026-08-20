import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Student1 from "../../src/assets/student1.png"
import Student2 from "../assets/student2.png"



const teachers = [
  {
    name: "Rahul Sir",
    subject: "Maths Teacher",
    desc: "10+ years experience in board & competitive exams",
    img: "https://picsum.photos/300/300?1",
  },
  {
    name: "Neha Ma’am",
    subject: "Physics Faculty",
    desc: "IIT background faculty",
    img: "https://picsum.photos/300/300?2",
  },
  {
    name: "Amit Sir",
    subject: "Chemistry Teacher",
    desc: "NEET & Board specialist",
    img: "https://picsum.photos/300/300?3",
  },
];

const students = [
  { name: "Rohit", percent: "95%", img: Student2 },
  { name: "Anjali", percent: "92%", img: Student1 },
  { name: "Vikas", percent: "90%", img: Student2 },
];

const Testimonial = () => {
  const teacherRef = useRef(null);
  const studentRef = useRef(null);

  const teacherTween = useRef(null);
  const studentTween = useRef(null);

  useEffect(() => {
    const teacherWidth = teacherRef.current.scrollWidth / 2;
    const studentWidth = studentRef.current.scrollWidth / 2;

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
  }, []);

  return (
    <section id='testimonial' className="py-16  overflow-hidden">
      {/* TEACHERS */}
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Expert Teachers
      </h2>

      <div
        className="overflow-hidden"
        onMouseEnter={() => teacherTween.current.pause()}
        onMouseLeave={() => teacherTween.current.resume()}
      >
        <div ref={teacherRef} className="flex gap-6 w-max px-6">
          {[...teachers, ...teachers].map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-6 flex min-w-[500px]"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-32 h-32 rounded-xl object-cover"
              />
              <div className="ml-6">
                <h3 className="text-xl font-semibold">{t.name}</h3>
                <p className="text-indigo-600">{t.subject}</p>
                <p className="text-gray-600 mt-2">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STUDENTS */}
      <h2 className="text-3xl font-bold text-center mt-20 mb-10">
        Our Top Students
      </h2>

      <div
        className="overflow-hidden"
        onMouseEnter={() => studentTween.current.pause()}
        onMouseLeave={() => studentTween.current.resume()}
      >
        <div ref={studentRef} className="flex gap-6 w-max px-6">
          {[...students, ...students].map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-4 min-w-[280px] text-center"
            >
              <img
                src={s.img}
                alt={s.name}
                className="w-full h-56 rounded-xl object-cover"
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
