"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { isTyping } from "../os/keyboard";
import { ReadingProgress } from "./ReadingProgress";

type Props = {
  /** Shows a bar at the top that fills up while you read. */
  progress?: boolean;
  children: ReactNode;
};

/**
 * The scrolling part of a site. Each page has its own, and Next.js hides a page
 * instead of removing it, so you come back to the same place.
 */
export function SitePage({ progress = false, children }: Props) {
  const scroller = useRef<HTMLDivElement>(null);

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
        className="@container h-full overflow-auto outline-none"
      >
        {children}
      </div>
    </div>
  );
}
