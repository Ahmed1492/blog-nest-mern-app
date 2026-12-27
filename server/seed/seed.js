// Adds sample blogs and comments to the database, or removes them again.
//   node seed/seed.js            shows what would be added, changes nothing
//   node seed/seed.js --add      adds the sample blogs that are not there yet
//   node seed/seed.js --remove   removes only the sample blogs and the comments on them
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../db/connection.js";
import Blog from "../db/models/blog.model.js";
import Comment from "../db/models/comment.model.js";
import { posts } from "./posts.js";

// Fixed ids: running this twice adds nothing twice, and --remove can't touch your own blogs.
const makeId = (kind, n) => new mongoose.Types.ObjectId(`5eed${kind}${String(n).padStart(18, "0")}`);
const DAY = 24 * 60 * 60 * 1000;

const inline = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

const toHtml = (body) => {
  const html = body.split("\n").map((line) => {
    if (line.startsWith("## ")) return `<h2>${inline(line.slice(3))}</h2>`;
    if (line.startsWith("> ")) return `<blockquote>${inline(line.slice(2))}</blockquote>`;
    if (line.startsWith("- ")) return `<li>${inline(line.slice(2))}</li>`;
    return `<p>${inline(line)}</p>`;
  });
  return html.join("").replace(/(<li>.*?<\/li>)+/g, "<ul>$&</ul>");
};

let commentNumber = 0;
const blogs = [];
const comments = [];
posts.forEach((post, i) => {
  const createdAt = new Date(`${post.date}T09:00:00Z`);
  const blog = makeId("00", i + 1);
  blogs.push({
    _id: blog,
    title: post.title,
    subTitle: post.subTitle,
    description: toHtml(post.body),
    category: post.category,
    image: post.image,
    isPublished: post.published !== false,
    createdAt,
    updatedAt: createdAt,
  });
  post.comments.forEach(([name, content, isApproved], j) => {
    const at = new Date(createdAt.getTime() + (j + 0.4) * DAY);
    commentNumber += 1;
    comments.push({ _id: makeId("01", commentNumber), name, content, blog, isApproved, createdAt: at, updatedAt: at });
  });
});

const addMissing = (Model, docs) =>
  Model.bulkWrite(
    docs.map(({ _id, ...doc }) => ({
      updateOne: { filter: { _id }, update: { $setOnInsert: doc }, upsert: true, timestamps: false },
    })),
  );

const action = process.argv[2];

for (const doc of blogs) await new Blog(doc).validate();
for (const doc of comments) await new Comment(doc).validate();

if (!action) {
  blogs.forEach((b) => console.log(`${b.isPublished ? "published" : "draft    "}  ${b.category.padEnd(11)} ${b.title}`));
  const waiting = comments.filter((c) => !c.isApproved).length;
  console.log(`\n${blogs.length} blogs and ${comments.length} comments (${waiting} waiting for review). Nothing was changed.`);
  console.log("Use --add to add them, or --remove to take them out.");
} else if (action === "--add" || action === "--remove") {
  try {
    await connectDB();
    if (action === "--add") {
      const added = await addMissing(Blog, blogs);
      const addedComments = await addMissing(Comment, comments);
      console.log(`Added ${added.upsertedCount} blogs and ${addedComments.upsertedCount} comments.`);
    } else {
      const ids = blogs.map((b) => b._id);
      const removedComments = await Comment.deleteMany({ blog: { $in: ids } });
      const removed = await Blog.deleteMany({ _id: { $in: ids } });
      console.log(`Removed ${removed.deletedCount} blogs and ${removedComments.deletedCount} comments.`);
    }
  } finally {
    await mongoose.disconnect();
  }
} else {
  console.error(`Unknown option: ${action}`);
  process.exitCode = 1;
}
