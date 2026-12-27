import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Footer from "../components/Footer";
import { plainExcerpt } from "../utils/text";

const formatDate = (timestamp) =>
  new Date(timestamp).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

const stripTags = (html) => (html || "").replace(/<[^>]*>/g, " ");

const SearchResult = ({ blog }) => (
  <li className="border-t border-night-line/50">
    <Link to={`/blog/${blog._id}`} className="group flex flex-col sm:flex-row gap-x-8 gap-y-5 py-7">
      <div className="sm:w-2/5 lg:w-[380px] shrink-0 self-start aspect-video overflow-hidden bg-ink/10">
        <img
          src={blog.image}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="min-w-0">
        <p className="mb-2 text-base text-soft">
          {blog.category}, {formatDate(blog.createdAt)}
        </p>
        <h2 className="night-display text-4xl lg:text-[2.625rem] leading-none font-extrabold break-words group-hover:text-accent lit:group-hover:underline decoration-2 underline-offset-4 transition-colors">
          {blog.title}
        </h2>
        <p className="mt-3 max-w-xl text-lg leading-normal">{plainExcerpt(blog.description, 160)}</p>
      </div>
    </Link>
  </li>
);

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const [searchInput, setSearchInput] = useState(query);
  const { blogs, blogsLoading } = useAppContext();

  // Keep the box in step with the URL when the visitor goes back or forward.
  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  const results = useMemo(() => {
    if (!query) return [];
    const needle = query.toLowerCase();
    return blogs.filter((blog) =>
      [blog.title, blog.category, stripTags(blog.description)].some((text) => (text || "").toLowerCase().includes(needle))
    );
  }, [query, blogs]);

  const handleSearch = (e) => {
    e.preventDefault();
    const next = searchInput.trim();
    setSearchParams(next ? { q: next } : {});
  };

  const summary = () => {
    if (!query) return "Search by title, category, or anything in the article.";
    if (blogsLoading) return "Searching...";
    const count = results.length === 0 ? "No results" : results.length === 1 ? "1 result" : `${results.length} results`;
    return (
      <>
        {count} for <strong className="font-bold break-words">{query}</strong>
      </>
    );
  };

  return (
    <div className="night min-h-screen bg-night text-mist">
      <main className="surface min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-6 pt-14 pb-18">
          <h1 className="night-display text-[clamp(3.75rem,9vw,7.25rem)] leading-[0.9] font-black mb-7">Search articles</h1>
          <form role="search" onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
            <input
              type="search"
              aria-label="Search by title, category, or content"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Try startup"
              className="w-full sm:flex-1 min-w-0 h-16 px-5 bg-transparent border-2 border-ink placeholder:text-soft text-[1.375rem] font-medium"
            />
            <button
              type="submit"
              className="h-16 px-9 bg-marquee text-night text-xl font-bold cursor-pointer hover:bg-ink hover:text-page transition-colors"
            >
              Search
            </button>
          </form>

          <p role="status" className="mt-7 mb-6 text-xl">
            {summary()}
          </p>

          {results.length > 0 && (
            <ul>
              {results.map((blog) => (
                <SearchResult key={blog._id} blog={blog} />
              ))}
            </ul>
          )}
          {query && !blogsLoading && results.length === 0 && (
            <p className="text-lg text-soft">
              Try a shorter word, or{" "}
              <Link to="/" className="text-ink font-semibold underline underline-offset-4">
                browse all articles
              </Link>
              .
            </p>
          )}
        </div>
      </main>
      <Footer night />
    </div>
  );
};

export default Search;
