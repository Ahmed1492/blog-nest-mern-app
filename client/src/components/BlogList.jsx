import React, { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import PosterCard from "./PosterCard";

const FILTERS = ["All", "Technology", "Startup", "Lifestyle", "Finance"];

// Each block of six articles is a row of four posters, then two wide stills.
const POSTERS_PER_BLOCK = 4;
const BLOCK_SIZE = 6;

const toBlocks = (blogs) => {
  const blocks = [];
  for (let i = 0; i < blogs.length; i += BLOCK_SIZE) {
    blocks.push(blogs.slice(i, i + BLOCK_SIZE));
  }
  return blocks;
};

const BlogList = ({ blogs, featuredId, isLoading }) => {
  const sectionRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("category");
  const category = FILTERS.includes(requested) ? requested : "All";

  // Footer category links change the URL from far below, so bring the list into view.
  useEffect(() => {
    if (category === "All" || !sectionRef.current) return;
    const { top } = sectionRef.current.getBoundingClientRect();
    if (top < 0 || top > window.innerHeight) sectionRef.current.scrollIntoView();
  }, [category]);

  const selectCategory = (name) =>
    setSearchParams(name === "All" ? {} : { category: name }, { replace: true, preventScrollReset: true });

  // The featured article is already in the hero, so only repeat it inside its category.
  const visible =
    category === "All"
      ? blogs.filter((blog) => blog._id !== featuredId)
      : blogs.filter((blog) => blog.category === category);

  return (
    <section ref={sectionRef} className="surface scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 mb-5">
        <h2 className="night-display text-5xl font-extrabold leading-none">Now showing</h2>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-x-6 lit:gap-x-1">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => selectCategory(name)}
              className={`py-2.5 lit:px-2.5 text-[17px] font-semibold cursor-pointer border-b-2 transition-colors ${
                category === name ? "text-accent border-marquee lit:bg-marquee" : "border-transparent hover:text-accent lit:hover:border-marquee"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div aria-busy="true" aria-label="Loading articles" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 motion-safe:animate-pulse">
          {Array.from({ length: POSTERS_PER_BLOCK }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-ink/10" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <p className="py-16 text-xl text-soft">
          {category === "All" ? "No articles to show right now." : `No ${category} articles yet. Try another category.`}
        </p>
      ) : (
        <div className="space-y-14">
          {toBlocks(visible).map((block) => (
            <div key={block[0]._id} className="space-y-14">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
                {block.slice(0, POSTERS_PER_BLOCK).map((blog) => (
                  <PosterCard key={blog._id} blog={blog} />
                ))}
              </div>
              {block.length > POSTERS_PER_BLOCK && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-8">
                  {block.slice(POSTERS_PER_BLOCK).map((blog) => (
                    <PosterCard key={blog._id} blog={blog} wide />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      </div>
    </section>
  );
};

export default BlogList;
