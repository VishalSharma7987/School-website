import React from "react";
import useReveal from "../hooks/useReveal";
import SectionTitle from "../Component/SectionTitle";
import { IMAGES } from "../assets/images";

const Gallary = () => {
  const ref = useReveal();

  return (
    <section id="gallery" ref={ref} className="px-6 py-20 scroll-mt-24 bg-sky-wash">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <SectionTitle
          eyebrow="Gallery"
          title="Life at Ganga Valley"
          sub="Our classrooms, our activities, and the everyday moments that make our school a warm place to grow."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {IMAGES.gallery.map((item) => (
            <figure
              key={item.caption}
              className="group relative rounded-2xl overflow-hidden shadow-md bg-white"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-[240px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pt-10 pb-4">
                <span className="font-[font2] font-bold text-white text-sm tracking-wide">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallary;
