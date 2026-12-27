import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

// Every blog, drafts included, with the publish and delete actions.
export const useAdminBlogs = () => {
  const { backEndUrl, token } = useAppContext();
  const [blogs, setBlogs] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | failed
  const [busyId, setBusyId] = useState(null);

  const fetchBlogs = useCallback(async () => {
    try {
      const res = await axios.get(`${backEndUrl}/api/blog/admin-blogs`, {
        headers: { Authorization: token, "ngrok-skip-browser-warning": "true" },
      });
      if (!res.data.success) throw new Error(res.data.message);
      setBlogs(res.data.blogs);
      setStatus("ready");
    } catch (error) {
      toast.error(error.message);
      // Keep showing posts that already loaded.
      setStatus((current) => (current === "ready" ? current : "failed"));
    }
  }, [backEndUrl, token]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const changeBlog = async (action, id) => {
    setBusyId(id);
    try {
      const res = await axios.post(
        `${backEndUrl}/api/blog/${action}`,
        { id },
        { headers: { Authorization: token, "ngrok-skip-browser-warning": "true" } },
      );
      if (!res.data.success) throw new Error(res.data.message);
      toast.success(res.data.message);
      await fetchBlogs();
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    } finally {
      setBusyId(null);
    }
  };

  return {
    blogs,
    status,
    busyId,
    toggleBlog: (blog) => changeBlog("toggle-publish", blog._id),
    // Resolves to true when the blog was deleted.
    deleteBlog: async (blog) =>
      window.confirm(`Delete "${blog.title}"? You can't undo this.`) && changeBlog("delete-blog", blog._id),
    retry: () => {
      setStatus("loading");
      fetchBlogs();
    },
  };
};
