import React, { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { AdminHeader, BlogStatus, DeleteButton, FilterTabs, LoadFailed, PublishButton } from "../../components/admin/AdminParts";
import { useAdminBlogs } from "../../hooks/useAdminBlogs";
import { blogFilters } from "../../utils/adminFilters";
import { formatDate } from "../../utils/text";

const AdminCard = ({ blog, busy, onToggle, onDelete }) => (
  <li className="flex flex-col">
    <Link
      to={`/admin/blog/${blog._id}`}
      tabIndex={-1}
      aria-hidden="true"
      className="block aspect-[16/10] overflow-hidden bg-night-panel"
    >
      <img
        src={blog.image}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover motion-safe:transition-transform duration-500 motion-safe:hover:scale-105"
      />
    </Link>
    <div className="flex items-center justify-between gap-3 mt-3.5 min-h-7 text-base text-haze">
      <span>
        {blog.category}, {formatDate(blog.createdAt)}
      </span>
      <BlogStatus isPublished={blog.isPublished} />
    </div>
    <h2 className="mt-1.5 mb-4 text-xl leading-snug font-semibold wrap-anywhere">
      <Link to={`/admin/blog/${blog._id}`} className="hover:text-marquee transition-colors">
        {blog.title}
      </Link>
    </h2>
    <div className="flex gap-2.5 mt-auto">
      <PublishButton blog={blog} disabled={busy} onClick={onToggle} className="flex-1" />
      <DeleteButton label={`Delete ${blog.title}`} disabled={busy} onClick={onDelete} />
    </div>
  </li>
);

const Dashboard = () => {
  const { waitingCount } = useOutletContext();
  const { blogs, status, busyId, toggleBlog, deleteBlog, retry } = useAdminBlogs();
  const [filterName, setFilterName] = useState("All");

  const filter = blogFilters.find((f) => f.name === filterName);
  const shownBlogs = blogs.filter(filter.matches);

  return (
    <>
      <AdminHeader title="Your blogs">
        <FilterTabs
          label="Filter blogs"
          filters={blogFilters}
          items={blogs}
          showCounts={status === "ready"}
          active={filterName}
          onChange={setFilterName}
        />
      </AdminHeader>

      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))] gap-x-5 gap-y-8">
        <li className="flex">
          <Link
            to="/admin/add-blog"
            className="flex-1 flex flex-col justify-between gap-8 min-h-44 p-6 bg-marquee hover:bg-mist text-night transition-colors"
          >
            <svg aria-hidden="true" className="w-16 h-16 -ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 4v16M4 12h16" />
            </svg>
            <span className="night-display text-[2.5rem] leading-none font-black">Write a new blog</span>
          </Link>
        </li>
        {status === "loading" &&
          [0, 1, 2].map((n) => (
            <li key={n} aria-hidden="true" className="motion-safe:animate-pulse">
              <div className="aspect-[16/10] bg-night-panel" />
              <div className="h-5 w-2/3 mt-4 bg-night-panel" />
              <div className="h-11 mt-14 bg-night-panel" />
            </li>
          ))}
        {shownBlogs.map((blog) => (
          <AdminCard
            key={blog._id}
            blog={blog}
            busy={busyId === blog._id}
            onToggle={() => toggleBlog(blog)}
            onDelete={() => deleteBlog(blog)}
          />
        ))}
      </ul>

      {status === "failed" && <LoadFailed what="blogs" onRetry={retry} />}
      {status === "ready" && shownBlogs.length === 0 && <p className="mt-8 text-lg text-haze">{filter.empty}</p>}

      {waitingCount > 0 && (
        <Link
          to="/admin/comments"
          className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-1 mt-10 px-6 py-5 bg-night-panel text-lg"
        >
          <span>
            {waitingCount === 1
              ? "1 comment is waiting for your review"
              : `${waitingCount} comments are waiting for your review`}
          </span>
          <span className="font-semibold text-marquee group-hover:underline underline-offset-4">Review comments</span>
        </Link>
      )}
    </>
  );
};

export default Dashboard;
