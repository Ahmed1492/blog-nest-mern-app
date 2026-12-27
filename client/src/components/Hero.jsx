import React from "react";
import { Link } from "react-router-dom";
import { plainExcerpt } from "../utils/text";

const Hero = ({ blog, isLoading }) => {
  if (isLoading) {
    return (
      <section aria-busy="true" aria-label="Loading featured article" className="min-h-[600px] lg:min-h-[650px] flex items-end">
        <div className="w-full max-w-7xl mx-auto px-6 pb-14 space-y-5 motion-safe:animate-pulse">
          <div className="h-5 w-28 bg-mist/10" />
          <div className="h-24 w-full max-w-2xl bg-mist/10" />
          <div className="h-24 w-full max-w-lg bg-mist/10" />
        </div>
      </section>
    );
  }

  const title = blog?.title || "Stories for curious minds";
  const text = blog
    ? plainExcerpt(blog.subTitle || blog.description)
    : "Articles on technology, lifestyle, finance, and startups.";
  // Long titles get a smaller size so the hero still fits on one screen.
  const titleSize =
    title.length > 32
      ? "text-[clamp(3rem,7vw,5.75rem)] max-w-[12em]"
      : "text-[clamp(4rem,11vw,8.75rem)] max-w-[8em]";

  return (
    <section className="relative isolate overflow-hidden min-h-[600px] lg:min-h-[650px] flex items-end">
      {blog && (
        <>
          <img src={blog.image} alt="" className="absolute inset-0 -z-20 w-full h-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-night/75 md:bg-transparent md:bg-linear-to-r md:from-night/90 md:via-night/75 md:to-night/20" />
        </>
      )}
      <div className="w-full max-w-7xl mx-auto px-6 pt-16 pb-14">
        {blog && <p className="text-lg font-semibold text-marquee mb-3">{blog.category}</p>}
        <h1 className={`night-display font-black leading-[0.9] text-balance break-words ${titleSize}`}>{title}</h1>
        <p className="mt-5 max-w-xl text-lg md:text-xl leading-relaxed">{text}</p>
        {blog && (
          <Link
            to={`/blog/${blog._id}`}
            className="mt-7 inline-flex items-center gap-3 bg-marquee text-night text-lg font-bold px-6 py-4 hover:bg-mist transition-colors"
          >
            Read the article
            <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 12h16M13 5l7 7-7 7" />
            </svg>
          </Link>
        )}
      </div>
    </section>
  );
};

export default Hero;
