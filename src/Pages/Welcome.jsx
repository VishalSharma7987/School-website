import React from "react";
import useReveal from "../hooks/useReveal";
import SectionTitle from "../Component/SectionTitle";
import { IMAGES } from "../assets/images";

const stats = [
  { value: "2004", label: "Established" },
  { value: "22+", label: "Years of Service" },
  { value: "153", label: "Happy Students" },
  { value: "5", label: "Classrooms" },
];

const Welcome = () => {
  const ref = useReveal();

  return (
    <section id="welcome" ref={ref} className="px-6 py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-sky-wash" />
            <img
              src={IMAGES.campus}
              alt="Ganga Valley Public School campus"
              className="relative w-full h-[320px] md:h-[420px] object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Text */}
          <div>
            <SectionTitle
              align="left"
              eyebrow="Welcome"
              title="Where Every Child Learns to Read, to Think, and to Care"
            />
            <div className="space-y-5 font-[font2] text-muted text-lg leading-relaxed -mt-6">
              <p>
                Nestled in the serene surroundings of{" "}
                <span className="font-bold text-ink">Rishikesh</span>, on the
                banks of the holy River Ganga, Ganga Valley Public School is a
                primary school dedicated to nurturing young minds from{" "}
                <span className="font-bold text-ink">Nursery to Class 5</span>.
              </p>
              <p>
                For 22 years, we have grown from a single activity hall and six
                students into a warm, close-knit community — but our founding
                belief has never changed: every child deserves quality
                education, regardless of where they come from.
              </p>
              <p className="font-[font1] text-ink text-xl italic">
                Quality Education. Equal Opportunity. Compassionate Citizens.
              </p>
            </div>
          </div>
        </div>

        {/* Stats band */}
        <div className="card-soft mt-16 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[color:var(--line)]">
          {stats.map((s) => (
            <div key={s.label} className="py-8 px-4 text-center">
              <p className="font-[font1] text-3xl md:text-4xl font-semibold text-river">
                {s.value}
              </p>
              <p className="font-[font2] text-sm font-bold tracking-wide uppercase text-muted mt-2">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Welcome;
