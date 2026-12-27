import React from "react";
import { AdminHeader } from "../../components/admin/AdminParts";
import BlogForm from "../../components/admin/BlogForm";

const AddBlog = () => (
  <>
    <AdminHeader title="Add blog" />
    <BlogForm />
  </>
);

export default AddBlog;
