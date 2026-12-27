import React from "react";
import { ActionButton, DeleteButton } from "./AdminParts";
import { formatDate } from "../../utils/text";

const CommentsTable = ({ comments, busyId, approveComment, deleteComment }) => (
  <ul className="border-t border-night-line/50">
    {comments.map((comment) => (
      <li
        key={comment._id}
        className="flex flex-col md:flex-row md:items-start justify-between gap-x-8 gap-y-4 py-6 border-b border-night-line/50"
      >
        <div className="min-w-0 wrap-anywhere">
          <h2 className="text-lg font-semibold">
            {comment.name}
            <span className="ml-3 text-base font-normal text-haze">{formatDate(comment.createdAt)}</span>
          </h2>
          <p className="mt-1.5 max-w-[65ch] text-lg leading-relaxed">{comment.content}</p>
          <p className="mt-2 text-base text-haze">On: {comment.blog?.title ?? "a deleted blog"}</p>
        </div>
        <div className="flex gap-2.5 shrink-0">
          {!comment.isApproved && (
            <ActionButton
              solid
              disabled={busyId === comment._id}
              onClick={() => approveComment(comment)}
              aria-label={`Approve comment by ${comment.name}`}
              className="flex-1 md:flex-none"
            >
              Approve
            </ActionButton>
          )}
          <DeleteButton
            label={`Delete comment by ${comment.name}`}
            disabled={busyId === comment._id}
            onClick={() => deleteComment(comment)}
          />
        </div>
      </li>
    ))}
  </ul>
);

export default CommentsTable;
