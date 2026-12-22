"use client";

import { useEffect, useRef } from "react";
import { FOCUS_TARGET } from "../../focus/FocusLayer";
import { useOsActions } from "../../os/OsProvider";
import { PROFILE } from "../../profile";
import { ChevronLeftIcon, FocusIcon } from "../../ui/icons";
import { useWindow } from "../../window/WindowContext";
import { Avatar, DraftBadge, Thumbnail } from "./PostParts";
import { ReadingProgress } from "./ReadingProgress";
import type { Post } from "./types";

type Props = { post: Post; onBack: () => void };

export function Article({ post, onBack }: Props) {
  const { app, inFocusMode } = useWindow();
  const { toggleFocusMode } = useOsActions();
  const scroller = useRef<HTMLDivElement>(null);

  // The card that was clicked is gone, so move the keyboard to the article.
  useEffect(() => scroller.current?.focus({ preventScroll: true }), []);

  return (
    <div className="relative h-full">
      <ReadingProgress scroller={scroller} />
      <div
        ref={scroller}
        {...FOCUS_TARGET}
        tabIndex={-1}
        className="h-full overflow-auto outline-none"
      >
        <article className="mx-auto flex max-w-187 animate-fade flex-col gap-5 px-6 pt-8 pb-20 select-text">
          <div className="-mx-2 flex h-8.5 justify-between text-ui text-ink-700">
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 rounded-full pr-3 pl-2 transition-colors hover:bg-subtle"
            >
              <ChevronLeftIcon size={16} />
              All stories
            </button>
            {!inFocusMode && (
              <button
                onClick={() => toggleFocusMode(app.id)}
                className="flex items-center gap-2 rounded-full bg-subtle px-3.5 transition-colors hover:bg-ink-200"
              >
                <FocusIcon />
                Read in focus
              </button>
            )}
          </div>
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
