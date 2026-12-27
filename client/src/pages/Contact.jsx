import React, { useState } from "react";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const contactInfo = [
  {
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    title: "Email",
    content: "hello@blognest.com",
    description: "Send us an email anytime",
  },
  {
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    title: "Live Chat",
    content: "Available 24/7",
    description: "Chat with our support team",
  },
  {
    icon: "M7 20l4-16m2 16l4-16M6 9h14M4 15h14",
    title: "Social Media",
    content: "@blognest",
    description: "Follow us on social platforms",
  },
];

const fieldClass =
  "w-full px-4 py-3 bg-transparent placeholder:text-soft text-[17px] border border-night-line focus:border-accent transition-colors";

const Field = ({ label, name, as: Tag = "input", ...props }) => (
  <div>
    <label htmlFor={name} className="block mb-2 font-semibold">
      {label} <span aria-hidden="true" className="text-accent">*</span>
    </label>
    <Tag id={name} name={name} required className={`${fieldClass} ${Tag === "textarea" ? "resize-y" : ""}`} {...props} />
  </div>
);

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData(EMPTY_FORM);
    setIsSubmitting(false);
  };

  return (
    <div className="night min-h-screen bg-night text-mist">
      <main className="surface">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid lg:grid-cols-2 gap-x-16 gap-y-14 items-start">
        <div>
          <p className="text-lg font-semibold text-accent mb-3">Get in Touch</p>
          <h1 className="night-display text-[clamp(4rem,11vw,8.75rem)] leading-[0.9] font-black">Contact Us</h1>
          <p className="mt-5 max-w-lg text-lg md:text-xl leading-relaxed">
            Have questions, suggestions, or just want to say hello? We'd love to hear from you.
          </p>

          <ul className="mt-12 border-t border-night-line/50">
            {contactInfo.map((info) => (
              <li key={info.title} className="flex items-start gap-5 py-6 border-b border-night-line/50">
                <svg aria-hidden="true" className="w-8 h-8 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d={info.icon} />
                </svg>
                <div>
                  <h2 className="text-base text-soft">{info.title}</h2>
                  <p className="text-xl font-semibold">{info.content}</p>
                  <p className="mt-1 text-base text-soft">{info.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <section aria-labelledby="contact-form-title" className="border border-night-line/50 p-6 sm:p-10">
          <h2 id="contact-form-title" className="night-display text-5xl font-extrabold leading-none">
            Send us a Message
          </h2>
          <p className="mt-3 mb-8 text-base text-soft">We'll get back to you within 24 hours</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
              <Field label="Email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" />
            </div>
            <Field label="Subject" name="subject" type="text" value={formData.subject} onChange={handleChange} placeholder="What's this about?" />
            <Field label="Message" name="message" as="textarea" rows={6} value={formData.message} onChange={handleChange} placeholder="Tell us more about your inquiry..." />
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 bg-marquee text-night text-lg font-bold cursor-pointer hover:bg-ink hover:text-page disabled:opacity-60 disabled:cursor-wait transition-colors"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </section>
        </div>
      </main>
      <Footer night />
    </div>
  );
};

export default Contact;
