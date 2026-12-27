import React, { useMemo } from "react";
import Hero from "../components/Hero";
import BlogList from "../components/BlogList";
import NewsLetter from "../components/NewsLetter";
import Footer from "../components/Footer";
import { useAppContext } from "../context/AppContext";

const Home = () => {
  const { blogs, blogsLoading } = useAppContext();
  const newestFirst = useMemo(
    () => [...blogs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [blogs]
  );
  const featured = newestFirst[0];

  return (
    <div className="night min-h-screen bg-night text-mist">
      <main>
        <Hero blog={featured} isLoading={blogsLoading} />
        <BlogList blogs={newestFirst} featuredId={featured?._id} isLoading={blogsLoading} />
      </main>
      <NewsLetter />
      <Footer night />
    </div>
  );
};

export default Home;
