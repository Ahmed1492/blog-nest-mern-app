import React, { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  BlogNotFound,
  BlogStatus,
  DeleteButton,
  LoadFailed,
  LoadingRows,
  PublishButton,
} from "../../components/admin/AdminParts";
import { useAdminBlogs } from "../../hooks/useAdminBlogs";
import { prepareArticle } from "../../utils/article";
import { formatDate } from "../../utils/text";

const FullBlog = ({ blog, busy, onToggle, onDelete }) => {
  const { html } = useMemo(() => prepareArticle(blog), [blog]);

  return (
    <article className="max-w-4xl">
      <div className="flex flex-wrap items-center gap-2.5 mb-8">
        <Link
          to={`/admin/blog/${blog._id}/edit`}
          className="inline-flex items-center h-11 px-6 bg-marquee text-night text-base font-semibold hover:bg-mist transition-colors"
        >
          Edit blog
        </Link>
        <PublishButton blog={blog} disabled={busy} onClick={onToggle} />
        {blog.isPublished && (
          <Link
            to={`/blog/${blog._id}`}
            className="inline-flex items-center h-11 px-5 border border-night-line text-base font-semibold hover:border-marquee hover:text-marquee transition-colors"
          >
            View on site
          </Link>
        )}
        <DeleteButton label={`Delete ${blog.title}`} disabled={busy} onClick={onDelete} />
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-haze">
        <span>
          {blog.category}, {formatDate(blog.createdAt)}
        </span>
        <BlogStatus isPublished={blog.isPublished} />
      </div>
      <h1 className="night-display mt-3 text-5xl md:text-[4rem] leading-[0.95] font-black text-balance wrap-anywhere">
        {blog.title}
      </h1>
      {blog.subTitle && <p className="mt-4 text-xl text-haze">{blog.subTitle}</p>}
      <img src={blog.image} alt="" className="w-full aspect-video object-cover my-8 bg-night-panel" />
      <div className="article-text max-w-[45rem]" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
};

const ViewBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs, status, busyId, toggleBlog, deleteBlog, retry } = useAdminBlogs();
  const blog = blogs.find((item) => item._id === id);

  if (status === "loading") return <LoadingRows />;
  if (status === "failed") return <LoadFailed what="blogs" onRetry={retry} />;
  if (!blog) return <BlogNotFound />;

  return (
    <FullBlog
      blog={blog}
      busy={busyId === id}
      onToggle={() => toggleBlog(blog)}
      onDelete={async () => {
        if (await deleteBlog(blog)) navigate("/admin", { replace: true });
      }}
    />
  );
};

export default ViewBlog;
