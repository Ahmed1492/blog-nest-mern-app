import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import BlogDetails from "../components/BlogDetails";
import BlogComments from "../components/BlogComments";
import PosterCard from "../components/PosterCard";
import axios from "axios";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const UP_NEXT_COUNT = 3;

const ArticleSkeleton = () => (
  <div aria-busy="true" aria-label="Loading article" className="max-w-7xl mx-auto px-6 pt-24 pb-20 motion-safe:animate-pulse">
    <div className="h-20 w-full max-w-3xl bg-mist/10" />
    <div className="mt-4 h-20 w-full max-w-xl bg-mist/10" />
    <div className="mt-14 w-full aspect-video lg:aspect-[2/1] bg-mist/10" />
  </div>
);

const ArticleNotFound = () => (
  <div className="max-w-7xl mx-auto px-6 py-24 lg:py-36">
    <h1 className="night-display text-[clamp(3.5rem,9vw,7rem)] leading-[0.9] font-black">Article not found</h1>
    <p className="mt-5 max-w-xl text-lg md:text-xl leading-relaxed">
      The article you're looking for doesn't exist or has been removed.
    </p>
    <Link to="/" className="mt-7 inline-block bg-marquee text-night text-lg font-bold px-6 py-4 hover:bg-mist transition-colors">
      Back to all articles
    </Link>
  </div>
);

const Blog = () => {
  const [blog, setBlog] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();
  const { backEndUrl, blogs } = useAppContext();

  useEffect(() => {
    let isCurrent = true;

    const fetchBlog = async () => {
      setIsLoading(true);
      setBlog(null);
      try {
        const { data } = await axios.get(`${backEndUrl}/api/blog/${id}`, {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        });
        if (isCurrent && data.success) setBlog(data.blog);
      } catch (error) {
        console.error(error);
        if (isCurrent) toast.error("Failed to load blog");
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    fetchBlog();
    return () => {
      isCurrent = false;
    };
  }, [backEndUrl, id]);

  // Same category first, then the newest of everything else.
  const upNext = useMemo(() => {
    if (!blog) return [];
    const sameCategory = (item) => (item.category === blog.category ? 1 : 0);
    return blogs
      .filter((item) => item._id !== blog._id)
      .sort((a, b) => sameCategory(b) - sameCategory(a) || new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, UP_NEXT_COUNT);
  }, [blog, blogs]);

  return (
    <div className="night min-h-screen bg-night text-mist">
      <main>
        {isLoading ? (
          <ArticleSkeleton />
        ) : !blog ? (
          <ArticleNotFound />
        ) : (
          <>
            <BlogDetails blog={blog}>
              <BlogComments backEndUrl={backEndUrl} id={id} />
            </BlogDetails>
            {upNext.length > 0 && (
              <section className="max-w-7xl mx-auto px-6 py-18">
                <h2 className="night-display text-5xl font-extrabold leading-none mb-6">Up next</h2>
                <div className="grid md:grid-cols-3 gap-x-5 gap-y-8">
                  {upNext.map((item) => (
                    <PosterCard key={item._id} blog={item} wide />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
      <Footer night />
    </div>
  );
};

export default Blog;
