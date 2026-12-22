"use client";

import { useEffect, useState } from "react";

type Answer = "checking" | "yes" | "no";

/** Asks our server if a site allows iframes. A web page cannot see this. */
export function useEmbeddable(url: string): Answer {
  const [answer, setAnswer] = useState<Answer>("checking");

  useEffect(() => {
    const controller = new AbortController();

    const ask = async () => {
      try {
        const response = await fetch(
          `/api/embeddable?url=${encodeURIComponent(url)}`,
          { signal: controller.signal },
        );
        const { embeddable } = await response.json();
        setAnswer(embeddable === true ? "yes" : "no");
      } catch {
        if (!controller.signal.aborted) setAnswer("no");
      }
    };

    ask();
    return () => controller.abort();
  }, [url]);

  return answer;
}
