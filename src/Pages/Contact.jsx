import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import emailjs from "emailjs-com";
import toast from "react-hot-toast";

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );

    gsap.fromTo(
      formRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.3,
        ease: "power3.out",
      }
    );
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    const form = formRef.current;
    const message = form.message.value.trim();

    // ✅ Custom validation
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
      id='contact'
      className="min-h-screen flex items-center justify-center px-4"
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl p-8 md:p-10">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
          Admission Enquiry
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Interested in enrolling your child at Ganga Valley Public School?
          <br />
          <span className="font-medium">
            Fill the form below and our team will contact you shortly.
          </span>
        </p>

        {/* FORM */}
        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="mt-8 space-y-5"
        >
          <input
            type="text"
            name="student_name"
            placeholder="Student Name"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            pattern="[0-9]{10}"
            title="Enter valid 10 digit phone number"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="text"
            name="class"
            placeholder="Class Applying For (Nursery – Class 5)"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="text"
            name="course"
            placeholder="Parent / Guardian Name"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500"
          />

          {/* ✅ MESSAGE BOX */}
          <textarea
            name="message"
            placeholder="Your message / query (min 10 characters)"
            rows="4"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 resize-none"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-lg hover:bg-indigo-700 active:scale-95 transition-all"
          >
            Submit Enquiry
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
