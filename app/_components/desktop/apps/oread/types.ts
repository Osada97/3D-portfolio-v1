/** What a list of posts needs to know about each one. */
export type PostSummary = {
  /** The file name without ".md". */
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  /** For people, such as "3 Dec 2026". */
  date: string;
  /** For computers, such as "2026-12-03". */
  isoDate: string;
  draft: boolean;
  readTime: string;
  /** Picks the gradient of the cover image. */
  thumbnail: number;
};

/** A post from content/oread, ready to read. */
export type Post = PostSummary & { html: string };
