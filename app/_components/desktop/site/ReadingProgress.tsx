"use client";

import { useEffect, useState, type RefObject } from "react";

/** A thin bar that fills up as the scroll area is read. */
export function ReadingProgress({
  scroller,
}: {
  scroller: RefObject<HTMLElement | null>;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;

    const measure = () => {
      const distance = element.scrollHeight - element.clientHeight;
      setProgress(distance > 0 ? element.scrollTop / distance : 1);
    };

    // The observer also fires once at the start, and when the window resizes.
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, [scroller]);

  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      aria-valuenow={Math.round(progress * 100)}
      style={{ scale: `${progress} 1` }}
      className="absolute inset-x-0 top-0 z-10 h-0.75 origin-left bg-accent"
    />
  );
}
