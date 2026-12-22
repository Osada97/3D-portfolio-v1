"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { isTyping } from "../os/keyboard";
import { ReadingProgress } from "./ReadingProgress";

type Props = {
  /** Shows a bar at the top that fills up while you read. */
  progress?: boolean;
  children: ReactNode;
};

/**
 * The scrolling part of a site. Next.js hides a page when you leave it, and
 * shows the same one when you come back.
 */
export function SitePage({ progress = false, children }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const lastTop = useRef(0);

  // The browser can forget the scroll position of a hidden page, so put it back
  // when the page is shown again.
  useLayoutEffect(() => {
    if (lastTop.current) scroller.current?.scrollTo(0, lastTop.current);
  }, []);

  // Give the page the arrow keys, unless you are typing in the search box.
  useEffect(() => {
    if (isTyping(document.activeElement)) return;
    scroller.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="relative h-full">
      {progress && <ReadingProgress scroller={scroller} />}
      <div
        ref={scroller}
        tabIndex={-1}
        onScroll={({ currentTarget }) => {
          lastTop.current = currentTarget.scrollTop;
        }}
        className="@container h-full overflow-auto outline-none"
      >
        {children}
      </div>
    </div>
  );
}
