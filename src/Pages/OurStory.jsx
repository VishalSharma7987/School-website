import React from "react";
import useReveal from "../hooks/useReveal";
import SectionTitle from "../Component/SectionTitle";
import { IMAGES } from "../assets/images";

const OurStory = () => {
  const ref = useReveal();

  return (
    <section id="about" ref={ref} className="px-6 py-20 scroll-mt-24 bg-sky-wash">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Text */}
          <div className="order-2 md:order-1">
            <SectionTitle align="left" eyebrow="About Us" title="Our Story" />
            <div className="space-y-5 font-[font2] text-muted text-lg leading-relaxed -mt-6">
              <p>
                Ganga Valley Public School began in{" "}
                <span className="font-bold text-ink">2004</span> with a simple
                but powerful idea: that every child — regardless of their
                family’s income or background — deserves access to good
                education.
              </p>
              <p>
                We started small: six children, one room, and one modest
                activity hall. What we lacked in infrastructure, we made up for
                in purpose. Over the years, that purpose has shaped everything
                about who we are.
              </p>
              <p>
                Today, we are a{" "}
                <span className="font-bold text-ink">
                  State Board (Uttarakhand)
                </span>{" "}
                primary institution educating 153 children from
                Nursery/Playgroup through Class 5 across five classrooms and an
                activity hall, with a small playground just 15 meters from our
                campus. But we remain, at heart, the same school we were on day
                one — one where the quality of a child’s education is never
                determined by the size of their family’s income.
              </p>
            </div>
          </div>

          {/* Photo */}
          <div className="relative order-1 md:order-2">
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl bg-marigold/20" />
            <img
              src={IMAGES.story}
              alt="The early days of Ganga Valley Public School"
              className="relative w-full h-[320px] md:h-[440px] object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Who We Are */}
        <div className="card-soft mt-16 p-8 md:p-12 text-center max-w-4xl mx-auto">
          <h3 className="font-[font1] text-2xl md:text-3xl font-semibold text-ink">
            Who We Are
          </h3>
          <div className="h-1 w-14 rounded-full bg-marigold mx-auto mt-4 mb-6" />
          <p className="font-[font2] text-muted text-lg leading-relaxed">
            Our classrooms bring together children from every kind of background
            — from well-off families and from families who earn their living one
            day’s wage at a time. Here, they share the same bench, the same
            books, the same lessons, and the same opportunities. This isn’t just
            a policy at Ganga Valley —{" "}
            <span className="font-bold text-river">it’s our identity</span>. We
            believe that equality isn’t something children should read about;
            it’s something they should live, every single day, in the classroom.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
