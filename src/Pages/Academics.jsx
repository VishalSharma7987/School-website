import React from "react";
import { BookOpen, Users, Backpack } from "lucide-react";
import useReveal from "../hooks/useReveal";
import SectionTitle from "../Component/SectionTitle";
import { IMAGES } from "../assets/images";

const highlights = [
  {
    icon: BookOpen,
    title: "State Board Curriculum",
    text: "Structured, quality education following the Uttarakhand State Board, from Nursery/Playgroup through Class 5.",
  },
  {
    icon: Users,
    title: "Individual Attention",
    text: "Small class sizes let our teachers give every child personal attention — no student is left behind, academically or personally.",
  },
  {
    icon: Backpack,
    title: "Learning Without the Burden",
    text: "Movement, breaks, and activity through the day instead of heavy bags and rigid hours — school should feel like a place children want to be.",
  },
];

const Academics = () => {
  const ref = useReveal();

  return (
    <section id="academics" ref={ref} className="px-6 py-20 scroll-mt-24 bg-sky-wash">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-full h-full rounded-2xl bg-white" />
            <img
              src={IMAGES.classroom}
              alt="Children learning in a classroom at Ganga Valley Public School"
              className="relative w-full h-[320px] md:h-[420px] object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Text */}
          <div>
            <SectionTitle
              align="left"
              eyebrow="Academics"
              title="Strong Foundations, Lasting Values"
            />
            <div className="space-y-5 font-[font2] text-muted text-lg leading-relaxed -mt-6">
              <p>
                Our academic approach balances strong foundational learning —
                literacy, numeracy, and core subjects — with something equally
                important: <span className="font-bold text-ink">character</span>.
              </p>
              <p>
                We believe a child’s early years should build not just
                knowledge, but values that last a lifetime. Alongside their
                regular curriculum, students are gently guided in life skills,
                environmental awareness, and responsible citizenship, so that
                what they learn in the classroom shapes how they live outside
                it.
              </p>
              <p>
                A child learns best when they are not exhausted, anxious, or
                overloaded — so alongside strong academics, we pay close
                attention to each child’s{" "}
                <span className="font-bold text-ink">mental wellbeing</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Highlight cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-14">
          {highlights.map((h) => (
            <div key={h.title} className="card-soft p-7">
              <div className="h-12 w-12 rounded-xl bg-sky-wash flex items-center justify-center text-river">
                <h.icon size={24} />
              </div>
              <h3 className="font-[font1] text-xl font-semibold text-ink mt-5">
                {h.title}
              </h3>
              <p className="font-[font2] text-muted leading-relaxed mt-3">
                {h.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Academics;
