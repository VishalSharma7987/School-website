import React from "react";
import { Eye, CheckCircle2 } from "lucide-react";
import useReveal from "../hooks/useReveal";
import SectionTitle from "../Component/SectionTitle";

const missionPoints = [
  "Provide quality primary education to every child in our community, regardless of economic background",
  "Create a learning environment built on equality, where no child is treated differently because of their family’s means",
  "Go beyond academics — teaching children to be responsible citizens who value life, kindness, and the environment",
  "Instill compassion for animals and voiceless creatures as a core part of a child’s character, not an afterthought",
  "Extend that same care beyond our classrooms — to the community dogs and animals who share our neighborhood",
  "Nurture confident, capable, good human beings — not just good students",
];

const VisionMission = () => {
  const ref = useReveal();

  return (
    <section id="vision-mission" ref={ref} className="px-6 py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <SectionTitle
          eyebrow="Our Purpose"
          title="Vision & Mission"
          sub="What we believe in, and how we bring it to life every day."
        />

        <div className="grid md:grid-cols-5 gap-8 w-full">
          {/* Vision */}
          <div className="card-soft md:col-span-2 p-8 md:p-10 bg-river-deep border-none text-white flex flex-col">
            <div className="h-12 w-12 rounded-xl bg-white/15 flex items-center justify-center">
              <Eye size={24} />
            </div>
            <h3 className="font-[font1] text-2xl font-semibold mt-6">
              Our Vision
            </h3>
            <p className="font-[font2] text-white/85 text-lg leading-relaxed mt-4">
              To raise a generation of children who are not only well-educated,
              but also kind, responsible, and compassionate — toward each other,
              toward animals, and toward the world they will one day inherit.
            </p>
          </div>

          {/* Mission */}
          <div className="card-soft md:col-span-3 p-8 md:p-10">
            <h3 className="font-[font1] text-2xl font-semibold text-ink">
              Our Mission
            </h3>
            <ul className="mt-6 space-y-4">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={22}
                    className="text-leaf shrink-0 mt-0.5"
                  />
                  <span className="font-[font2] text-muted leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
