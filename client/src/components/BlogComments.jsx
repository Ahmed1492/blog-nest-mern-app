import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const requestConfig = { headers: { "ngrok-skip-browser-warning": "true" } };

const fieldClass = "w-full px-4 py-3 border border-night-line bg-transparent text-[17px]";

const formatDate = (timestamp) =>
  new Date(timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const BlogComments = ({ backEndUrl, id }) => {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    const fetchComments = async () => {
      try {
        const { data } = await axios.post(`${backEndUrl}/api/comment/blog-comments`, { blog: id }, requestConfig);
        if (!isCurrent) return;
        if (data.success) {
          setComments(data.comments);
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        if (isCurrent) toast.error(error.message);
      }
    };

    setComments([]);
    fetchComments();
    return () => {
      isCurrent = false;
    };
  }, [backEndUrl, id]);

  const addComment = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      return toast.error("Please add your name and a comment.");
    }
    setIsSubmitting(true);
    try {
      const { data } = await axios.post(
        `${backEndUrl}/api/comment/add`,
        { name: name.trim(), content: comment.trim(), blog: id },
        requestConfig
      );
      if (data.success) {
        toast.success(data.message);
        setName("");
        setComment("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
      <section aria-labelledby="comments-title" className="min-w-0">
        <h2 id="comments-title" className="night-display text-5xl leading-none font-extrabold mb-6">
          {comments.length === 1 ? "1 comment" : `${comments.length} comments`}
        </h2>
        {comments.length === 0 ? (
          <p className="text-lg">No comments yet. Be the first to add one.</p>
        ) : (
          <ul className="border-b border-night-line/50">
            {comments.map((item) => (
              <li key={item._id} className="flex gap-4 py-6 border-t border-night-line/50">
                <div aria-hidden="true" className="night-display w-12 h-12 shrink-0 bg-marquee text-night flex items-center justify-center text-[1.625rem] font-black">
                  {item.name?.trim().charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-[17px]">
                    <strong className="font-bold">{item.name}</strong>{" "}
                    <span className="text-soft">{formatDate(item.createdAt || item.updatedAt)}</span>
                  </p>
                  <p className="mt-1.5 text-lg leading-normal break-words whitespace-pre-line">{item.content}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <form onSubmit={addComment} className="min-w-0">
        <h2 className="night-display text-5xl leading-none font-extrabold mb-6">Add your comment</h2>
        <label htmlFor="comment-name" className="block mb-2 text-[17px] font-semibold">
          Name
        </label>
        <input
          id="comment-name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={fieldClass}
        />
        <label htmlFor="comment-content" className="block mt-5 mb-2 text-[17px] font-semibold">
          Comment
        </label>
        <textarea
          id="comment-content"
          rows={5}
          required
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className={`${fieldClass} resize-y`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 h-13 px-7 bg-marquee text-night text-[17px] font-bold cursor-pointer hover:bg-ink hover:text-page disabled:opacity-60 disabled:cursor-wait transition-colors"
        >
          {isSubmitting ? "Posting..." : "Post comment"}
        </button>
      </form>
    </div>
  );
};

export default BlogComments;
