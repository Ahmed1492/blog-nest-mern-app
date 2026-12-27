import React, { useState } from "react";
import { AdminHeader, FilterTabs, LoadFailed, LoadingRows } from "../../components/admin/AdminParts";
import ListBlogTable from "../../components/admin/ListBlogTable";
import { useAdminBlogs } from "../../hooks/useAdminBlogs";
import { blogFilters } from "../../utils/adminFilters";

const ListBlogs = () => {
  const { blogs, status, busyId, toggleBlog, deleteBlog, retry } = useAdminBlogs();
  const [filterName, setFilterName] = useState("All");

  const filter = blogFilters.find((f) => f.name === filterName);
  const shownBlogs = blogs.filter(filter.matches);

  return (
    <>
      <AdminHeader title="Blogs list">
        <FilterTabs
          label="Filter blogs"
          filters={blogFilters}
          items={blogs}
          showCounts={status === "ready"}
          active={filterName}
          onChange={setFilterName}
        />
      </AdminHeader>

      {status === "loading" && <LoadingRows />}
      {status === "failed" && <LoadFailed what="blogs" onRetry={retry} />}
      {status === "ready" &&
        (shownBlogs.length === 0 ? (
          <p className="text-lg text-haze">{filter.empty}</p>
        ) : (
          <ListBlogTable blogs={shownBlogs} busyId={busyId} toggleBlog={toggleBlog} deleteBlog={deleteBlog} />
        ))}
    </>
  );
};

export default ListBlogs;
