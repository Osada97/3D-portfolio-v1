"use client";

import { useEffect, useRef } from "react";
import { PROFILE } from "../../profile";
import { ChevronLeftIcon } from "../../ui/icons";
import { Avatar, DraftBadge, Thumbnail } from "./PostParts";
import { ReadingProgress } from "./ReadingProgress";
import type { Post } from "./types";

type Props = { post: Post; onBack: () => void };

export function Article({ post, onBack }: Props) {
  const scroller = useRef<HTMLDivElement>(null);

  // The card that was clicked is gone, so move the keyboard to the article.
  useEffect(() => scroller.current?.focus({ preventScroll: true }), []);

  return (
    <div className="relative h-full">
      <ReadingProgress scroller={scroller} />
      <div
        ref={scroller}
        tabIndex={-1}
        className="h-full overflow-auto outline-none"
      >
        <article className="mx-auto flex max-w-187 animate-fade flex-col gap-5 px-6 pt-8 pb-20 select-text">
          <button
            onClick={onBack}
            className="-ml-2 flex h-8.5 items-center gap-1.5 self-start rounded-full pr-3 pl-2 text-ui text-ink-700 transition-colors hover:bg-subtle"
          >
            <ChevronLeftIcon size={16} />
            All stories
          </button>
          <h1 className="font-serif text-title font-bold">{post.title}</h1>
          <p className="text-standfirst text-ink-600">{post.subtitle}</p>
          <div className="flex items-center gap-3 border-y border-ink-200 py-3.5 text-ui">
            <Avatar className="size-10 text-copy" />
            <div>
              <div className="font-semibold">{PROFILE.name}</div>
              <div className="flex items-center gap-2 text-ink-600">
                {post.readTime} · {post.date}
                {post.draft && <DraftBadge />}
              </div>
            </div>
          </div>
          <Thumbnail index={post.thumbnail} className="h-70 rounded-pill" />
          {/* Safe: the HTML comes from this project's own Markdown files. */}
          <div
            className="prose-oread"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </article>
      </div>
    </div>
  );
}
