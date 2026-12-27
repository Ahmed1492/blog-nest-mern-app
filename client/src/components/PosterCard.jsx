import React from "react";
import { Link } from "react-router-dom";

const PosterCard = ({ blog, wide = false }) => (
  <article>
    <Link to={`/blog/${blog._id}`} className="group block">
      <div className={`overflow-hidden bg-ink/10 ${wide ? "aspect-video" : "aspect-[3/4]"}`}>
        <img
          src={blog.image}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <p className="mt-3.5 mb-1 text-base text-soft">{blog.category}</p>
      <h3
        className={`group-hover:text-accent lit:group-hover:underline decoration-2 underline-offset-4 transition-colors ${
          wide ? "night-display text-3xl md:text-[2.375rem] leading-[1.02] font-extrabold" : "text-xl leading-snug font-semibold"
        }`}
      >
        {blog.title}
      </h3>
    </Link>
  </article>
);

export default PosterCard;
