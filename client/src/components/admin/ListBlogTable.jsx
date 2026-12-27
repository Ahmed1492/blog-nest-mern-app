import React from "react";
import { Link } from "react-router-dom";
import { BlogStatus, DeleteButton, PublishButton } from "./AdminParts";
import { formatDate } from "../../utils/text";

const ListBlogTable = ({ blogs, busyId, toggleBlog, deleteBlog }) => (
  <ul className="border-t border-night-line/50">
    {blogs.map((blog) => (
      <li
        key={blog._id}
        className="flex flex-wrap md:flex-nowrap items-center gap-x-5 gap-y-4 py-4 border-b border-night-line/50"
      >
        <Link to={`/admin/blog/${blog._id}`} tabIndex={-1} aria-hidden="true" className="shrink-0">
          <img src={blog.image} alt="" loading="lazy" className="w-24 md:w-28 aspect-[16/10] object-cover bg-night-panel" />
        </Link>
        <div className="flex-1 basis-40 min-w-0">
          <h2 className="text-lg leading-snug font-semibold wrap-anywhere">
            <Link to={`/admin/blog/${blog._id}`} className="hover:text-marquee transition-colors">
              {blog.title}
            </Link>
          </h2>
          <p className="mt-1 text-base text-haze">
            {blog.category}, {formatDate(blog.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="flex-1 md:flex-none md:w-28 flex text-base">
            <BlogStatus isPublished={blog.isPublished} />
          </div>
          <PublishButton blog={blog} disabled={busyId === blog._id} onClick={() => toggleBlog(blog)} className="w-32" />
          <DeleteButton label={`Delete ${blog.title}`} disabled={busyId === blog._id} onClick={() => deleteBlog(blog)} />
        </div>
      </li>
    ))}
  </ul>
);

export default ListBlogTable;
