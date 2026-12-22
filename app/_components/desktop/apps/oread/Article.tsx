import Link from "next/link";
import { PROFILE } from "../../profile";
import { ChevronLeftIcon } from "../../ui/icons";
import { Avatar, DraftBadge, Thumbnail } from "./PostParts";
import { FEED_URL } from "./routes";
import type { Post } from "./types";

/** One post. The text column is 700px wide, which is easy to read. */
export function Article({ post }: { post: Post }) {
  return (
    <article className="mx-auto flex max-w-187 flex-col gap-5 px-5 pt-6 pb-20 sm:px-6 sm:pt-8 sm:pb-30">
      <Link
        href={FEED_URL}
        className="-ml-2 flex h-8.5 items-center gap-1.5 self-start rounded-full pr-3 pl-2 text-ui text-ink-700 transition-colors hover:bg-subtle"
      >
        <ChevronLeftIcon size={16} />
        All stories
      </Link>
      <h1 className="font-serif text-name font-bold sm:text-title">
        {post.title}
      </h1>
      <p className="text-standfirst text-ink-600">{post.subtitle}</p>
      <div className="flex items-center gap-3 border-y border-ink-200 py-3.5 text-ui">
        <Avatar className="size-10 text-copy" />
        <div>
          <div className="font-semibold">{PROFILE.name}</div>
          <div className="flex items-center gap-2 text-ink-600">
            <span>
              {post.readTime} · <time dateTime={post.isoDate}>{post.date}</time>
            </span>
            {post.draft && <DraftBadge />}
          </div>
        </div>
      </div>
      <Thumbnail index={post.thumbnail} className="h-44 rounded-pill sm:h-70" />
      {/* Safe: the HTML comes from this project's own Markdown files. */}
      <div
        className="prose-oread"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}
