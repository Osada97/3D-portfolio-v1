"use client";

import Link from "next/link";
import { PROFILE } from "../../profile";
import { useFilter } from "./FilterContext";
import { Avatar, DraftBadge, Thumbnail } from "./PostParts";
import { getPostUrl } from "./routes";
import { FEED_TOPICS, filterPosts, SIDEBAR_TOPICS } from "./topics";
import type { PostSummary } from "./types";

/** The home page of Oread: every post, with topics to choose from. */
export function Feed({ posts }: { posts: PostSummary[] }) {
  const { topic, search } = useFilter();
  const matches = filterPosts(posts, topic, search);

  return (
    <div className="flex justify-center gap-8 px-5 py-6 @3xl:px-8 @3xl:py-9 @5xl:gap-14">
      <div className="flex max-w-160 min-w-0 flex-1 flex-col">
        <h1 className="sr-only">Stories on Oread</h1>
        <TopicTabs />
        {matches.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {matches.length === 0 && (
          <p className="py-12 text-lead text-ink-600">
            No stories here yet. Try another topic or search.
          </p>
        )}
      </div>
      <aside className="hidden w-70 shrink-0 flex-col gap-7 pt-2 @3xl:flex">
        <TopicChips />
        <AuthorCard />
      </aside>
    </div>
  );
}

function TopicTabs() {
  const { topic, setTopic } = useFilter();

  return (
    <div
      role="group"
      aria-label="Filter stories"
      className="mb-2 flex gap-5 overflow-x-auto overflow-y-hidden border-b border-ink-200 text-ui sm:gap-6"
    >
      {FEED_TOPICS.map((name) => (
        <button
          key={name}
          aria-pressed={name === topic}
          onClick={() => setTopic(name)}
          className={`shrink-0 border-b-2 pb-3 transition-colors ${
            name === topic
              ? "border-ink-900 font-semibold"
              : "border-transparent text-ink-600 hover:text-ink-900"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link
      href={getPostUrl(post.slug)}
      prefetch
      className="-mx-3 flex items-center gap-4 rounded-button border-b border-subtle px-3 py-6 -outline-offset-2 transition-colors hover:bg-ink-100 sm:gap-6"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="flex items-center gap-2 text-label text-ink-700">
          <Avatar className="size-5.5 text-caption" />
          {PROFILE.name}
        </span>
        <h2 className="font-serif text-headline font-bold">{post.title}</h2>
        <span className="text-lead text-ink-600">{post.subtitle}</span>
        <span className="mt-1 flex flex-wrap items-center gap-2.5 text-label text-ink-600">
          <span className="rounded-full bg-ink-200 px-2.5 py-0.75 text-ink-700">
            {post.tag}
          </span>
          {post.readTime}
          {post.draft && <DraftBadge />}
        </span>
      </span>
      <Thumbnail
        index={post.thumbnail}
        className="h-16 w-20 rounded-button sm:h-24 sm:w-35"
      />
    </Link>
  );
}

function TopicChips() {
  const { topic, setTopic } = useFilter();

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lead font-semibold">Topics</h2>
      <div className="flex flex-wrap gap-2 text-label">
        {SIDEBAR_TOPICS.map((name) => (
          <button
            key={name}
            aria-pressed={name === topic}
            onClick={() => setTopic(name)}
            className={`rounded-pill px-3.5 py-2 transition-colors ${
              name === topic
                ? "bg-ink-900 text-window"
                : "bg-subtle hover:bg-ink-200"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}

function AuthorCard() {
  return (
    <section className="flex flex-col gap-2.5 rounded-pill border border-ink-200 bg-ink-100 p-5">
      <div className="flex items-center gap-2.5">
        <Avatar className="size-10 text-copy" />
        <div>
          <h2 className="text-lead font-semibold">{PROFILE.name}</h2>
          <p className="text-label text-ink-700">{PROFILE.role}</p>
        </div>
      </div>
      <p className="text-ui text-ink-700">{PROFILE.bio}</p>
    </section>
  );
}
