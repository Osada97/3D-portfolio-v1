"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../os/motion";

/** Keeps something on the page a little longer, so it can animate out. */
export function usePresence(active: boolean, leaveMs: number) {
  const [present, setPresent] = useState(active);
  if (active && !present) setPresent(true);

  useEffect(() => {
    if (active || !present) return;
    const delay = prefersReducedMotion() ? 0 : leaveMs;
    const timer = setTimeout(() => setPresent(false), delay);
    return () => clearTimeout(timer);
  }, [active, present, leaveMs]);

  return { present, leaving: present && !active };
}
