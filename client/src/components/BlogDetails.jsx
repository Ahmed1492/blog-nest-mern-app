import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { prepareArticle } from "../utils/article";
import { plainExcerpt } from "../utils/text";

const shareButton =
  "inline-flex items-center h-12 px-5 border border-night-line text-base font-semibold cursor-pointer hover:bg-ink hover:text-page transition-colors";

const ShareLinks = ({ title }) => {
  const url = window.location.origin + window.location.pathname;
  const encodedUrl = encodeURIComponent(url);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy the link. Copy it from the address bar instead.");
    }
  };

  return (
    <div className="mt-12 pt-6 border-t border-night-line/50 flex flex-wrap items-center gap-3">
      <span className="font-semibold mr-2">Share this article</span>
      <a
        className={shareButton}
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        X
      </a>
      <a
        className={shareButton}
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Facebook
      </a>
      <button type="button" className={shareButton} onClick={copyLink}>
        Copy link
      </button>
    </div>
  );
};

const BlogDetails = ({ blog, children }) => {
  const { html, sections } = useMemo(() => prepareArticle(blog), [blog]);

  const readTime = Math.max(1, Math.ceil((blog.description?.replace(/<[^>]*>/g, "").length || 0) / 1000));
  const published = new Date(blog.createdAt || blog.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <header className={`max-w-7xl mx-auto px-6 pt-7 ${blog.image ? "pb-36 sm:pb-52 lg:pb-72" : "pb-14"}`}>
        <Link to="/" className="inline-flex items-center gap-2.5 py-3 text-[17px] font-semibold hover:text-marquee transition-colors">
          <svg aria-hidden="true" className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 12H4M11 5l-7 7 7 7" />
          </svg>
          All articles
        </Link>
        <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-x-12 gap-y-6">
          <h1 className="night-display flex-1 min-w-0 text-[clamp(3rem,7.6vw,6.125rem)] leading-[0.9] font-black text-balance break-words">
            {blog.title}
          </h1>
          <div className="lg:w-64 shrink-0 text-lg leading-normal">
            <p className="font-semibold text-marquee">{blog.category}</p>
            {blog.subTitle && <p className="mt-1">{plainExcerpt(blog.subTitle, 200)}</p>}
            <p className="mt-1 text-haze">
              {published}, {readTime} min read
            </p>
          </div>
        </div>
      </header>

      <div className="surface flow-root">
        <div className="max-w-7xl mx-auto px-6 pb-18">
          {blog.image && (
            <img
              src={blog.image}
              alt=""
              className="relative w-full aspect-video lg:aspect-[2/1] object-cover -mt-26 sm:-mt-42 lg:-mt-62"
            />
          )}
          <div className="pt-12 lg:pt-16 flex flex-col lg:flex-row items-start gap-x-20 gap-y-10">
            {sections.length > 0 && (
              <nav
                aria-label="In this article"
                className="w-full lg:w-60 shrink-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto text-[17px] leading-snug"
              >
                <p className="mb-2 font-bold">In this article</p>
                <ul>
                  {sections.map((section) => (
                    <li key={section.id} className="border-t border-night-line/50">
                      <a href={`#${section.id}`} className="block py-3 hover:underline underline-offset-4">
                        {section.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <article className={`w-full min-w-0 max-w-[45rem] ${sections.length > 0 ? "" : "mx-auto"}`}>
              <div className="article-text" dangerouslySetInnerHTML={{ __html: html }} />
              <ShareLinks title={blog.title} />
            </article>
          </div>
          <div className="mt-18 pt-16 border-t border-night-line/50">{children}</div>
        </div>
      </div>
    </>
  );
};

export default BlogDetails;
