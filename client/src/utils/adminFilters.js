export const blogFilters = [
  { name: "All", matches: () => true, empty: "You have no blogs yet." },
  { name: "Published", matches: (blog) => blog.isPublished, empty: "You have no published blogs." },
  { name: "Drafts", matches: (blog) => !blog.isPublished, empty: "You have no drafts." },
];

export const commentFilters = [
  { name: "Waiting", matches: (comment) => !comment.isApproved, empty: "No comments are waiting for your review." },
  { name: "Approved", matches: (comment) => comment.isApproved, empty: "You have no approved comments yet." },
];
