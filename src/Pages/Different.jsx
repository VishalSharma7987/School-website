import React, { useEffect, useRef } from "react";

const Different = () => {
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
      { threshold: 0.15 }
    );

    observer.observe(section);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="different"
      className="flex items-center justify-center px-6 py-20 scroll-mt-24"
    >
      <div className="max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 md:p-14 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-[font1] font-bold text-gray-900 mb-6">
          What Makes Us Different
        </h2>

        {/* Divider */}
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />

        {/* Content */}
        <div className="space-y-6 text-lg text-gray-700 font-[font2] leading-relaxed">
          <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900">
            A School Where Every Child Belongs
          </h3>
          <p>
            At Ganga Valley Public School, children from well-off families and
            children whose parents earn daily wages sit side by side — same
            bench, same book, same class, same quality of education. We didn’t
            just decide to be inclusive; it’s the very reason our school exists.{" "}
            <span className="text-blue-600 font-semibold">
              Equality here isn’t a value we teach — it’s a value our students
              live every day.
            </span>
          </p>

          <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900 pt-4">
            Education Beyond the Books
          </h3>
          <p>
            We believe a truly educated person is not just one who can read and
            write, but one who is kind, responsible, and aware of the world
            around them. Alongside academics, our students learn what it means
            to be a good human being — how to care for others, how to be
            responsible citizens, and how to protect and value the environment
            they live in.
          </p>

          <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900 pt-4">
            A Campus That Teaches Compassion
          </h3>
          <p>
            Perhaps nothing captures the spirit of Ganga Valley Public School
            better than our resident dogs — rescued, vaccinated, well-fed, and
            completely at home on our campus. They rest in our classrooms, walk
            our corridors, and form real bonds with our students. The children
            love and look out for them, and in return, these gentle companions
            watch over the children with quiet loyalty and affection.
          </p>
          <p>
            It’s an everyday lesson in kindness that no lecture could ever
            replace: that every living being, however small or voiceless,
            deserves love, care, and respect. This is what we mean when we say
            we don’t just teach children to be educated —{" "}
            <span className="text-blue-600 font-semibold">
              we teach them to be compassionate
            </span>
            .
          </p>

          <h3 className="text-2xl md:text-3xl font-[font1] font-bold text-gray-900 pt-4">
            A Responsibility That Extends Beyond Our Gates
          </h3>
          <p>
            Our care for animals doesn’t stop at the school boundary. Ganga
            Valley Public School also looks after the community dogs in our
            surrounding neighborhood — feeding them, ensuring they are
            vaccinated, and treating them as part of the community we serve, not
            strays to be ignored.
          </p>
          <p>
            Over time, this has quietly shaped attitudes well beyond our
            classrooms. Parents who see their children greet these dogs with
            warmth and gentleness at school often carry that same regard home
            with them. Neighbors have grown more mindful of the animals living
            alongside them. In its own small way, our school has become a reason
            for more kindness toward animals in the wider community — proof that
            when children are raised to value every living being, that value
            doesn’t stay behind the school gates. It travels home with them, and
            outward into the world.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Different;
