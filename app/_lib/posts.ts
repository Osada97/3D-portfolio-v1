import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { Marked, Renderer } from "marked";
import { cacheLife } from "next/cache";
import type {
  Post,
  PostSummary,
} from "../_components/desktop/apps/oread/types";

const POSTS_DIR = path.join(process.cwd(), "content", "oread");
const WORDS_PER_MINUTE = 200;

// Links open in a new tab, so a reader never loses OZORA.
const markdown = new Marked({
  renderer: {
    link(token) {
      return Renderer.prototype.link
        .call(this, token)
        .replace("<a ", '<a target="_blank" rel="noopener noreferrer" ');
    },
  },
});

/**
 * Every Oread post, newest first. "use cache" runs this while the site is
 * being built and stores the result, so visitors never wait for the files.
 */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("max");

  const files = (await readdir(POSTS_DIR)).filter((file) =>
    file.endsWith(".md"),
  );
  const posts = await Promise.all(files.map(readPost));

  return posts
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .map(({ date, ...post }, index) => ({
      ...post,
      date: formatDate(date),
      isoDate: date.toISOString().slice(0, 10),
      // Counted from the oldest, so a new post never recolours the others.
      thumbnail: index,
    }))
    .reverse();
}

/** The posts without their text, so lists do not send it to the browser. */
export async function getPostSummaries(): Promise<PostSummary[]> {
  const posts = await getPosts();
  return posts.map((post) => {
    const summary: PostSummary & { html?: string } = { ...post };
    delete summary.html;
    return summary;
  });
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((post) => post.slug === slug);
}

async function readPost(file: string) {
  const { data, content } = matter(
    await readFile(path.join(POSTS_DIR, file), "utf-8"),
  );

  for (const field of ["title", "subtitle", "tag", "date"]) {
    if (!data[field])
      throw new Error(`content/oread/${file} is missing "${field}".`);
  }

  const words = content.trim().split(/\s+/).length;

  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title),
    subtitle: String(data.subtitle),
    tag: String(data.tag),
    date: new Date(data.date),
    draft: data.draft === true,
    readTime: `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`,
    html: await markdown.parse(content),
  };
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
