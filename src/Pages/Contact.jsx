import React, { useRef } from "react";
import emailjs from "emailjs-com";
import toast from "react-hot-toast";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import useReveal from "../hooks/useReveal";
import SectionTitle from "../Component/SectionTitle";

const infoItems = [
  {
    icon: MapPin,
    title: "Visit Us",
    text: "Ganga Valley Public School, Rishikesh, Uttarakhand",
  },
  {
    icon: Phone,
    title: "Call Us",
    text: "+91 98765 43210",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Message us any time — we reply during school hours",
  },
  {
    icon: Clock,
    title: "School Hours",
    text: "Monday – Saturday, 8:00 AM – 1:30 PM",
  },
];

const inputCls =
  "w-full px-4 py-3 rounded-xl border border-line bg-white font-[font2] text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-[color:var(--river)] transition";

const Contact = () => {
  const sectionRef = useReveal();
  const formRef = useRef(null);

  const sendEmail = (e) => {
    e.preventDefault();

    const form = formRef.current;
    const message = form.message.value.trim();

    if (message.length < 10) {
      toast.error("Message should be at least 10 characters long");
      return;
    }

    emailjs
      .sendForm(
        "service_6pxstsb",
        "template_hklk0sh",
        form,
        "jfYyi2B1ono6iGJyY"
      )
      .then(
        () => {
          toast.success("Admission enquiry sent successfully!");
          form.reset();
        },
        (error) => {
          toast.error("Failed to send. Try again!");
          console.error(error.text);
        }
      );
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="px-6 py-20 scroll-mt-24 bg-sky-wash"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <SectionTitle
          eyebrow="Admissions & Contact"
          title="We’d Love to Meet Your Child"
          sub="Have a question, or ready to enrol? Send us an enquiry and our team will contact you shortly."
        />

        <div className="grid md:grid-cols-5 gap-8 w-full items-start">
          {/* Contact info */}
          <div className="md:col-span-2 space-y-4">
            {infoItems.map((item) => (
              <div key={item.title} className="card-soft p-5 flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-sky-wash flex items-center justify-center text-river shrink-0">
                  <item.icon size={22} />
                </div>
                <div>
                  <h3 className="font-[font1] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="font-[font2] text-muted text-sm leading-relaxed mt-1">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Enquiry form */}
          <div className="card-soft md:col-span-3 p-8 md:p-10">
            <h3 className="font-[font1] text-2xl font-semibold text-ink">
              Admission Enquiry
            </h3>
            <p className="font-[font2] text-muted mt-2">
              Admissions open for Nursery/Playgroup to Class 5.
            </p>

            <form ref={formRef} onSubmit={sendEmail} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="student_name"
                  placeholder="Student Name"
                  required
                  className={inputCls}
                />
                <input
                  type="text"
                  name="course"
                  placeholder="Parent / Guardian Name"
                  required
                  className={inputCls}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  pattern="[0-9]{10}"
                  title="Enter valid 10 digit phone number"
                  className={inputCls}
                />
                <input
                  type="text"
                  name="class"
                  placeholder="Class Applying For"
                  required
                  className={inputCls}
                />
              </div>

              <textarea
                name="message"
                placeholder="Your message / query (min 10 characters)"
                rows="4"
                className={`${inputCls} resize-none`}
              />

              <button type="submit" className="btn-primary w-full text-lg">
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
