import React from "react";
import { Users, BookHeart, PawPrint, Globe2 } from "lucide-react";
import useReveal from "../hooks/useReveal";
import SectionTitle from "../Component/SectionTitle";
import { IMAGES } from "../assets/images";

const pillars = [
  {
    icon: Users,
    title: "A School Where Every Child Belongs",
    text: "Children from well-off families and children whose parents earn daily wages sit side by side — same bench, same book, same class, same quality of education. We didn’t just decide to be inclusive; it’s the very reason our school exists. Equality here isn’t a value we teach — it’s a value our students live every day.",
  },
  {
    icon: BookHeart,
    title: "Education Beyond the Books",
    text: "A truly educated person is not just one who can read and write, but one who is kind, responsible, and aware of the world around them. Alongside academics, our students learn what it means to be a good human being — how to care for others, and how to protect and value the environment they live in.",
  },
  {
    icon: PawPrint,
    title: "A Campus That Teaches Compassion",
    text: "Our resident dogs — rescued, vaccinated, well-fed, and completely at home on our campus — rest in our classrooms and form real bonds with our students. It’s an everyday lesson in kindness no lecture could replace: every living being, however small or voiceless, deserves love, care, and respect.",
  },
  {
    icon: Globe2,
    title: "A Responsibility Beyond Our Gates",
    text: "We also look after the community dogs in our neighborhood — feeding them and ensuring they are vaccinated. Parents and neighbors have grown more mindful of the animals living alongside them. When children are raised to value every living being, that value travels home with them, and outward into the world.",
  },
];

const Different = () => {
  const ref = useReveal();

  return (
    <section id="different" ref={ref} className="px-6 py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <SectionTitle
          eyebrow="Why Us"
          title="What Makes Us Different"
          sub="We don’t just teach children to be educated — we teach them to be compassionate."
        />

        {/* Pillars */}
        <div className="grid md:grid-cols-2 gap-6 w-full">
          {pillars.map((p) => (
            <div key={p.title} className="card-soft p-8">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-sky-wash flex items-center justify-center text-river shrink-0">
                  <p.icon size={24} />
                </div>
                <h3 className="font-[font1] text-xl font-semibold text-ink leading-snug">
                  {p.title}
                </h3>
              </div>
              <p className="font-[font2] text-muted leading-relaxed mt-5">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        {/* Photo banner */}
        <div className="relative w-full mt-12 rounded-2xl overflow-hidden shadow-lg">
          <img
            src={IMAGES.compassion}
            alt="Students of Ganga Valley Public School with the campus dogs"
            className="w-full h-[260px] md:h-[360px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 font-[font1] text-white text-xl md:text-2xl font-semibold drop-shadow">
            Kindness is part of our curriculum.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Different;
