import React, { useState } from "react";
import toast from "react-hot-toast";

const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success("You're subscribed! 🎉");
    setEmail("");
  };

  return (
    <section id="newsletter" className="on-marquee bg-marquee text-night">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 items-end gap-x-12 gap-y-6">
        <h2 className="night-display text-[clamp(2.75rem,5vw,4rem)] leading-[0.95] font-black text-balance">
          New articles, straight to your inbox
        </h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="block mb-2 font-semibold">
            Email address
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full sm:flex-1 min-w-0 h-13 px-4 bg-night text-mist placeholder:text-haze text-[17px]"
            />
            <button
              type="submit"
              className="h-13 px-7 border-2 border-night text-[17px] font-bold cursor-pointer hover:bg-night hover:text-marquee transition-colors"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default NewsLetter;
