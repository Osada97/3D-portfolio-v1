/** A post from content/oread, ready to show. */
export type Post = {
  /** The file name without ".md". */
  slug: string;
  title: string;
  subtitle: string;
  tag: string;
  date: string;
  draft: boolean;
  readTime: string;
  /** Picks the gradient of the cover image. */
  thumbnail: number;
  html: string;
};
