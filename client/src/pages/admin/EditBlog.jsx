import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AdminHeader, BlogNotFound, LoadFailed, LoadingRows } from "../../components/admin/AdminParts";
import BlogForm from "../../components/admin/BlogForm";
import { useAdminBlogs } from "../../hooks/useAdminBlogs";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs, status, retry } = useAdminBlogs();
  const blog = blogs.find((item) => item._id === id);
  const goBack = () => navigate(`/admin/blog/${id}`);

  if (status === "loading") return <LoadingRows />;
  if (status === "failed") return <LoadFailed what="blogs" onRetry={retry} />;
  if (!blog) return <BlogNotFound />;

  return (
    <>
      <AdminHeader title="Edit blog" />
      <BlogForm key={id} blog={blog} onSaved={goBack} onCancel={goBack} />
    </>
  );
};

export default EditBlog;
