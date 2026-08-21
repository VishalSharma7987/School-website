import React, { useEffect, useRef } from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";

const Gallary = () => {
  const galleryRef = useRef(null);

  useEffect(() => {
    const el = galleryRef.current;
    el.style.opacity = 0;
    el.style.transform = "translateY(40px)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = "all 0.9s ease-out";
          el.style.opacity = 1;
          el.style.transform = "translateY(0)";
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
  }, []);

  return (
    <section
    id='gallery'
      ref={galleryRef}
      className="py-24 flex flex-col items-center px-6 scroll-mt-24"
    >
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-[font1] text-center mb-3">
        Our Classrooms & Learning Environment
      </h2>

      <p className="text-base md:text-lg font-[font2] text-center max-w-3xl text-gray-700 mb-12">
        Take a look at our classrooms, activities, and everyday school life —
        a warm, joyful, and caring atmosphere where every child belongs.
      </p>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        {[img1, img2, img3, img4].map((img, index) => (
          <div
            key={index}
            className="group relative rounded-3xl overflow-hidden bg-white/60 backdrop-blur-lg shadow-lg"
          >
            <img
              src={img}
              alt={`gallery-${index}`}
              className="w-full h-[280px] object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallary;
