import React from "react";
import Footer from "../components/Footer";
import heroImage from "../assets/blog_pic_3.png";

const reasons = [
  "Expert-curated content",
  "Multiple categories",
  "Regular updates",
  "Free access forever",
  "Community-driven",
];

const stats = [
  { number: "10+", label: "Articles Published" },
  { number: "5", label: "Categories" },
  { number: "100%", label: "Free Content" },
  { number: "24/7", label: "Available" },
];

const features = [
  {
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    title: "Quality Content",
    description: "Curated articles on technology, lifestyle, finance, and startups from expert writers.",
  },
  {
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    title: "Latest Trends",
    description: "Stay updated with the newest developments in tech and the business world.",
  },
  {
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    title: "Insights & Tips",
    description: "Practical advice and actionable insights to help you grow personally and professionally.",
  },
  {
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
    title: "Community",
    description: "Join a community of curious minds sharing knowledge and experiences.",
  },
];

const team = [{ name: "Ahmed Mohamed", role: "Founder & Lead Writer", initials: "AM" }];

const About = () => (
  <div className="night min-h-screen bg-night text-mist">
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden min-h-[480px] lg:min-h-[540px] flex items-end">
        <img src={heroImage} alt="" className="absolute inset-0 -z-20 w-full h-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-night/75 md:bg-transparent md:bg-linear-to-r md:from-night/90 md:via-night/75 md:to-night/20" />
        <div className="w-full max-w-7xl mx-auto px-6 pt-16 pb-14">
          <p className="text-lg font-semibold text-marquee mb-3">Our Story</p>
          <h1 className="night-display text-[clamp(4rem,11vw,8.75rem)] leading-[0.9] font-black">About BlogNest</h1>
          <p className="mt-5 max-w-xl text-lg md:text-xl leading-relaxed">
            Your go-to platform for discovering insightful articles, staying updated with the latest trends,
            and connecting with a community of curious minds.
          </p>
        </div>
      </section>

      <div className="surface">
      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid lg:grid-cols-[3fr_2fr] gap-x-16 gap-y-12 items-start">
        <div>
          <h2 className="night-display text-5xl font-extrabold leading-none mb-6">Our Mission</h2>
          <div className="max-w-2xl space-y-5 text-lg md:text-xl leading-relaxed">
            <p>
              At BlogNest, we believe in the power of knowledge sharing. Our mission is to create
              a platform where writers can share their expertise and readers can discover valuable
              insights across various domains.
            </p>
            <p>
              Whether you're looking to stay updated with the latest technology trends, improve your
              lifestyle, understand financial concepts, or learn about startups, we've got you covered.
            </p>
          </div>
        </div>
        <div className="bg-marquee text-night p-8">
          <h2 className="night-display text-4xl font-black leading-none mb-6">Why Choose BlogNest?</h2>
          <ul className="space-y-3.5 text-lg font-semibold">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-center gap-3">
                <svg aria-hidden="true" className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="BlogNest in numbers" className="max-w-7xl mx-auto px-6">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-8 py-10 border-y border-night-line/50">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-base text-soft">{stat.label}</dt>
              <dd className="night-display text-6xl md:text-7xl font-black leading-none">{stat.number}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <h2 className="night-display text-5xl font-extrabold leading-none">What We Offer</h2>
        <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">
          Discover the features that make BlogNest your ideal destination for quality content.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {features.map((feature) => (
            <div key={feature.title}>
              <svg aria-hidden="true" className="w-9 h-9 text-accent mb-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d={feature.icon} />
              </svg>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-base leading-relaxed text-soft">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="night-display text-5xl font-extrabold leading-none mb-8">Meet the Team</h2>
        <div className="flex flex-wrap gap-8">
          {team.map((member) => (
            <div key={member.name} className="flex items-center gap-5">
              <div aria-hidden="true" className="night-display w-24 h-24 shrink-0 bg-marquee text-night flex items-center justify-center text-5xl font-black">
                {member.initials}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-base text-soft mt-1">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>
    </main>
    <Footer night />
  </div>
);

export default About;
