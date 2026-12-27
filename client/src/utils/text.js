// Turns stored rich-text HTML into plain text, cut at a word boundary.
export const plainExcerpt = (html, maxLength = 140) => {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html.replace(/</g, " <"), "text/html");
  const text = doc.body.textContent.replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).replace(/\s+\S*$/, "")}…`;
};

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
