import React from "react";
import { Link } from "react-router-dom";

export const AdminHeader = ({ title, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 mb-8">
    <h1 className="night-display text-5xl md:text-[4rem] leading-none font-black">{title}</h1>
    {children}
  </div>
);

export const FilterTabs = ({ label, filters, items, showCounts, active, onChange }) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-1">
    {filters.map(({ name, matches }) => (
      <button
        key={name}
        type="button"
        aria-pressed={active === name}
        onClick={() => onChange(name)}
        className={`h-11 px-3.5 sm:px-4 text-base font-semibold cursor-pointer transition-colors ${
          active === name ? "bg-marquee text-night" : "text-mist hover:text-marquee"
        }`}
      >
        {name}
        {showCounts && ` ${items.filter(matches).length}`}
      </button>
    ))}
  </div>
);

export const BlogStatus = ({ isPublished }) =>
  isPublished ? (
    <span className="flex items-center gap-2 text-mist">
      <span aria-hidden="true" className="w-2 h-2 rounded-full bg-marquee" />
      Published
    </span>
  ) : (
    <span className="px-2.5 py-0.5 bg-marquee text-night font-semibold">Draft</span>
  );

export const ActionButton = ({ solid = false, className = "", ...props }) => (
  <button
    type="button"
    className={`h-11 px-5 text-base font-semibold border cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-wait ${
      solid
        ? "border-marquee bg-marquee text-night hover:bg-mist hover:border-mist"
        : "border-night-line hover:border-marquee hover:text-marquee"
    } ${className}`}
    {...props}
  />
);

export const PublishButton = ({ blog, className, ...props }) => (
  <ActionButton
    solid={!blog.isPublished}
    aria-label={`${blog.isPublished ? "Unpublish" : "Publish"} ${blog.title}`}
    className={className}
    {...props}
  >
    {blog.isPublished ? "Unpublish" : "Publish"}
  </ActionButton>
);

export const DeleteButton = ({ label, ...props }) => (
  <button
    type="button"
    aria-label={label}
    className="w-11 h-11 shrink-0 flex items-center justify-center border border-night-line hover:border-marquee hover:text-marquee cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-wait"
    {...props}
  >
    <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6" />
    </svg>
  </button>
);

export const LoadFailed = ({ what, onRetry }) => (
  <div role="alert" className="mt-8 text-lg">
    <p className="mb-3">Your {what} could not be loaded.</p>
    <ActionButton onClick={onRetry}>Try again</ActionButton>
  </div>
);

export const BlogNotFound = () => (
  <>
    <AdminHeader title="Blog not found" />
    <Link to="/admin" className="text-lg font-semibold text-marquee hover:underline underline-offset-4">
      Back to your blogs
    </Link>
  </>
);

export const LoadingRows = () => (
  <div aria-hidden="true" className="space-y-3 motion-safe:animate-pulse">
    {[0, 1, 2, 3].map((n) => (
      <div key={n} className="h-24 bg-night-panel" />
    ))}
  </div>
);
