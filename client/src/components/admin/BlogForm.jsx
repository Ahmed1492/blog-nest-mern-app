import React, { useEffect, useRef, useState } from "react";
import { blogCategories } from "../../assets/assets";
import Quill from "quill";
import { toast } from "react-hot-toast";
import axios from "axios";
import { parse } from "marked";
import { ActionButton } from "./AdminParts";
import { useAppContext } from "../../context/AppContext";

// "All" is a filter on the home page, not a real category.
const categories = blogCategories.filter((name) => name !== "All");

const fieldClass =
  "block w-full h-12 mt-2 px-3.5 bg-night text-mist text-base font-normal placeholder:text-haze border border-night-line";

// The AI service can return its error as a JSON string.
const readError = (data) => {
  const text = data.message || data.err || "Something went wrong";
  try {
    return JSON.parse(text).error?.message || text;
  } catch {
    return text;
  }
};

// Without "blog" the form creates a new blog; with it, the form edits that blog.
const BlogForm = ({ blog, onSaved, onCancel }) => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState(blog?.title ?? "");
  const [subTitle, setSubTitle] = useState(blog?.subTitle ?? "");
  const [category, setCategory] = useState(blog?.category ?? "Startup");
  const [isPublished, setIsPublished] = useState(blog?.isPublished ?? false);
  const [isAdding, setIsAdding] = useState(false);
  const [isWriting, setIsWriting] = useState(false);
  const { backEndUrl, token } = useAppContext();
  const editorRef = useRef(null);
  const quillRef = useRef(null);
  const textChanged = useRef(false);
  const startText = useRef(blog?.description ?? "");
  const cover = preview || blog?.image;
  // Keep an older category that is no longer in the list.
  const options = categories.includes(category) ? categories : [category, ...categories];

  useEffect(() => {
    // Create the editor only once.
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: "snow" });
      quillRef.current.root.setAttribute("role", "textbox");
      quillRef.current.root.setAttribute("aria-multiline", "true");
      quillRef.current.root.setAttribute("aria-labelledby", "blog-text-label");
      // setContents, unlike pasting, does not move the cursor into the editor.
      if (startText.current) {
        quillRef.current.setContents(quillRef.current.clipboard.convert({ html: startText.current }), "silent");
      }
      quillRef.current.on("text-change", () => {
        textChanged.current = true;
      });
    }
  }, []);

  useEffect(() => () => URL.revokeObjectURL(preview), [preview]);

  const chooseImage = (file) => {
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cover) return toast.error("Please choose a cover image");
    const editor = quillRef.current;
    if (!editor.getText().trim() && !editor.root.querySelector("img, iframe")) {
      return toast.error("Please write the blog text");
    }

    setIsAdding(true);
    try {
      const formData = new FormData();
      formData.append(
        "blog",
        JSON.stringify({
          id: blog?._id,
          title,
          subTitle,
          category,
          isPublished,
          // The editor can drop formatting it doesn't know, so untouched text is not sent again.
          description: blog && !textChanged.current ? undefined : editor.root.innerHTML,
        }),
      );
      if (image) formData.append("image", image);
      const res = await axios.post(`${backEndUrl}/api/blog/${blog ? "update-blog" : "create-blog"}`, formData, {
        headers: { Authorization: token, "ngrok-skip-browser-warning": "true" },
      });
      if (!res.data.success) throw new Error(readError(res.data));
      toast.success(res.data.message);
      if (blog) return onSaved();
      setTitle("");
      setSubTitle("");
      setCategory("Startup");
      chooseImage(null);
      editor.setText("");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsAdding(false);
    }
  };

  const generateContent = async () => {
    if (!title.trim()) return toast.error("Please enter a title first");
    setIsWriting(true);
    try {
      const res = await axios.post(
        `${backEndUrl}/api/blog/generate`,
        { prompt: title },
        { headers: { Authorization: token, "ngrok-skip-browser-warning": "true" } },
      );
      if (!res.data.success) throw new Error(readError(res.data));
      quillRef.current.setText("");
      quillRef.current.clipboard.dangerouslyPasteHTML(parse(res.data.content));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsWriting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid xl:grid-cols-[minmax(0,1fr)_20rem] gap-x-10 gap-y-8 max-w-6xl">
      <div className="min-w-0 space-y-6">
        <label className="block text-base font-semibold">
          Title
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-base font-semibold">
          Subtitle
          <input type="text" required value={subTitle} onChange={(e) => setSubTitle(e.target.value)} className={fieldClass} />
        </label>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span id="blog-text-label" className="text-base font-semibold">
              Blog text
            </span>
            <ActionButton disabled={isWriting} onClick={generateContent}>
              {isWriting ? "Writing..." : "Generate with AI"}
            </ActionButton>
          </div>
          <div aria-busy={isWriting} className={`night-editor ${isWriting ? "opacity-50 pointer-events-none" : ""}`}>
            <div ref={editorRef} />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <p className="mb-2 text-base font-semibold">Cover image</p>
          <label className="relative block aspect-[16/10] bg-night-panel border border-dashed border-night-line hover:border-marquee cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-marquee">
            {cover ? (
              <>
                <img src={cover} alt="Chosen cover" className="w-full h-full object-cover" />
                <span className="absolute left-0 bottom-0 px-3 py-2 bg-night text-base font-semibold">Change image</span>
              </>
            ) : (
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-base">
                <svg aria-hidden="true" className="w-8 h-8 text-marquee" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4" />
                </svg>
                Choose an image
              </span>
            )}
            <input
              type="file"
              accept="image/*"
              aria-label="Cover image"
              className="sr-only"
              onChange={(e) => {
                if (e.target.files[0]) chooseImage(e.target.files[0]);
                e.target.value = ""; // so the same file can be chosen again
              }}
            />
          </label>
        </div>
        <label className="block text-base font-semibold">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={fieldClass}>
            {options.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-3 min-h-11 text-base font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="w-5 h-5 accent-marquee cursor-pointer"
          />
          {blog ? "Published" : "Publish now"}
        </label>
        <ActionButton type="submit" solid disabled={isAdding} className="w-full">
          {isAdding ? "Saving..." : blog ? "Save changes" : isPublished ? "Publish blog" : "Save as draft"}
        </ActionButton>
        {onCancel && (
          <ActionButton onClick={onCancel} className="w-full">
            Cancel
          </ActionButton>
        )}
      </div>
    </form>
  );
};

export default BlogForm;
