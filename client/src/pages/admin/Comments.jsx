import React, { useCallback, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { AdminHeader, FilterTabs, LoadFailed, LoadingRows } from "../../components/admin/AdminParts";
import CommentsTable from "../../components/admin/CommentsTable";
import { useAppContext } from "../../context/AppContext";
import { commentFilters } from "../../utils/adminFilters";

const Comments = () => {
  const { backEndUrl, token } = useAppContext();
  const { refreshWaiting } = useOutletContext();
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | failed
  const [busyId, setBusyId] = useState(null);
  const [filterName, setFilterName] = useState("Waiting");

  const fetchComments = useCallback(async () => {
    try {
      const res = await axios.get(`${backEndUrl}/api/comment/comments-admin`, {
        headers: { Authorization: token, "ngrok-skip-browser-warning": "true" },
      });
      if (!res.data.success) throw new Error(res.data.message);
      setComments(res.data.comments);
      setStatus("ready");
    } catch (error) {
      toast.error(error.message);
      setStatus((current) => (current === "ready" ? current : "failed"));
    }
  }, [backEndUrl, token]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const changeComment = async (path, id, body) => {
    setBusyId(id);
    try {
      const res = await axios.post(`${backEndUrl}/api/comment/${path}`, body, {
        headers: { Authorization: token, "ngrok-skip-browser-warning": "true" },
      });
      if (!res.data.success) throw new Error(res.data.message);
      toast.success(res.data.message);
      await Promise.all([fetchComments(), refreshWaiting()]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  const deleteComment = (comment) => {
    if (window.confirm(`Delete the comment by ${comment.name}? You can't undo this.`)) {
      changeComment(`delete/${comment._id}`, comment._id, {});
    }
  };

  const filter = commentFilters.find((f) => f.name === filterName);
  const shownComments = comments.filter(filter.matches);

  return (
    <>
      <AdminHeader title="Comments">
        <FilterTabs
          label="Filter comments"
          filters={commentFilters}
          items={comments}
          showCounts={status === "ready"}
          active={filterName}
          onChange={setFilterName}
        />
      </AdminHeader>

      {status === "loading" && <LoadingRows />}
      {status === "failed" && (
        <LoadFailed
          what="comments"
          onRetry={() => {
            setStatus("loading");
            fetchComments();
          }}
        />
      )}
      {status === "ready" &&
        (shownComments.length === 0 ? (
          <p className="text-lg text-haze">{filter.empty}</p>
        ) : (
          <CommentsTable
            comments={shownComments}
            busyId={busyId}
            approveComment={(comment) => changeComment("approve-comment", comment._id, { id: comment._id })}
            deleteComment={deleteComment}
          />
        ))}
    </>
  );
};

export default Comments;
