const normalize = (text) => (text || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().toLowerCase();

// Prepares stored post HTML for the article page: drops an opening heading that only
// repeats the title or subtitle, gives headings ids, and lists them for the side menu.
export const prepareArticle = ({ description, title, subTitle }) => {
  const { body } = new DOMParser().parseFromString(description || "", "text/html");

  const first = body.firstElementChild;
  if (first?.matches("h1, h2") && [title, subTitle].some((t) => normalize(t) === normalize(first.textContent))) {
    first.remove();
  }

  const headings = [...body.querySelectorAll("h1, h2, h3")].filter((h) => h.textContent.trim());
  headings.forEach((heading, i) => {
    heading.id = `section-${i + 1}`;
  });

  // Use the highest heading level that appears more than once, so the menu stays short.
  const level = ["H1", "H2", "H3"].find((tag) => headings.filter((h) => h.tagName === tag).length > 1);
  const sections = headings
    .filter((h) => h.tagName === level)
    .map((h) => ({ id: h.id, text: h.textContent.replace(/\s+/g, " ").trim() }));

  return { html: body.innerHTML, sections };
};
