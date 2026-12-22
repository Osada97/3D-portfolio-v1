"use client";

import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent } from "react";
import type { SiteAppId } from "../os/apps";
import { isTyping } from "../os/keyboard";
import { useOsActions, useOsState } from "../os/OsProvider";

/** The ways back to the monitor. Esc does the same as Minimise. */
export function useLeaveSite(id: SiteAppId) {
  const router = useRouter();
  const { sceneUrl } = useOsState();
  const { quitSite } = useOsActions();

  // Makes going back instant.
  useEffect(() => router.prefetch(sceneUrl), [router, sceneUrl]);

  const minimise = () => router.push(sceneUrl);

  const close = () => {
    quitSite(id);
    router.push(sceneUrl);
  };

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape" && !isTyping(event.target)) minimise();
  });

  useEffect(() => {
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return { minimise, close };
}
