import type { PostSummary } from "./types";

export const ALL_TOPICS = "For you";

/** The tabs above the feed. */
export const FEED_TOPICS = [ALL_TOPICS, "3D", "Design", "React Three Fiber"];

/** The chips in the sidebar. Each one is the tag of a post. */
export const SIDEBAR_TOPICS = [
  "React Three Fiber",
  "Three.js",
  "Blender",
  "Next.js",
  "Design",
];

/** A topic normally matches the tag with the same name. "3D" is wider. */
const WIDER_TOPICS: Record<string, string[]> = {
  "3D": ["3D", "Blender", "Three.js", "React Three Fiber"],
};

function isInTopic(post: PostSummary, topic: string) {
  if (topic === ALL_TOPICS) return true;
  return (WIDER_TOPICS[topic] ?? [topic]).includes(post.tag);
}

/** True when the title, subtitle or tag contains the text. */
export function matchesText(post: PostSummary, text: string) {
  return [post.title, post.subtitle, post.tag].some((field) =>
    field.toLowerCase().includes(text.trim().toLowerCase()),
  );
}

export function filterPosts(posts: PostSummary[], topic: string, text: string) {
  return posts.filter(
    (post) => isInTopic(post, topic) && matchesText(post, text),
  );
}
