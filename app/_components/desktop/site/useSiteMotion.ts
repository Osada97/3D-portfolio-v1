"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  type RefObject,
} from "react";
import { findSiteApp, type SiteAppId } from "../os/apps";
import { getScreenRect } from "../os/desktopScale";
import { getDockButton } from "../os/dockPosition";
import { isTyping } from "../os/keyboard";
import { useOsActions, useOsState } from "../os/OsProvider";
import type { Rect } from "../os/types";
import { growSite, shrinkSite, stopAnimations } from "./animateSite";
import { HISTORY_EVENT } from "./constants";

/**
 * Animates a site in and out, and gives the ways back to the monitor. The page
 * changes after the closing animation, so the site is there to be seen.
 */
export function useSiteMotion(
  id: SiteAppId,
  site: RefObject<HTMLElement | null>,
) {
  const router = useRouter();
  const { siteOrigin, sceneUrl } = useOsState();
  const { quitSite } = useOsActions();
  const leaving = useRef(false);

  // Makes going back instant.
  useEffect(() => router.prefetch(sceneUrl), [router, sceneUrl]);

  // Next.js hides a page when you leave it, and shows it again later. These
  // effects run each time it is shown, and clean up each time it is hidden.
  const open = useEffectEvent(() => {
    leaving.current = false;
    // Without an origin the page was opened directly. Then it just fades in,
    // with the CSS animation in SiteShell.
    if (site.current && siteOrigin) growSite(site.current, siteOrigin);
  });

  useLayoutEffect(() => {
    const element = site.current;
    open();
    return () => stopAnimations(element);
  }, [site]);

  const leave = async (getTarget: () => Rect | null, goBack: () => void) => {
    if (leaving.current || !site.current) return;
    leaving.current = true;
    if (await shrinkSite(site.current, getTarget)) goBack();
  };

  const minimise = () =>
    leave(
      () => getDockButton(id)?.getBoundingClientRect() ?? null,
      () => router.push(sceneUrl),
    );

  const close = () =>
    leave(getScreenRect, () => {
      quitSite(id);
      router.push(sceneUrl);
    });

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape" && !isTyping(event.target)) minimise();
  });

  /**
   * The browser's Back button. The address has already changed, but the router
   * does not know yet (see instrumentation-client.ts). So hold the event, play
   * the closing animation, and then send it again for the router.
   */
  const onHistory = useEffectEvent((event: Event) => {
    const goesToScene = window.location.pathname === sceneUrl.split("?")[0];
    if (!goesToScene || leaving.current) return;

    event.preventDefault();
    leave(getScreenRect, () => {
      // Forward was pressed during the animation, so stay on the site.
      if (findSiteApp(window.location.pathname)) {
        stopAnimations(site.current);
        leaving.current = false;
        return;
      }
      quitSite(id);
      const { state } = window.history;
      window.dispatchEvent(new PopStateEvent("popstate", { state }));
    });
  });

  useEffect(() => {
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener(HISTORY_EVENT, onHistory);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(HISTORY_EVENT, onHistory);
    };
  }, []);

  return { minimise, close };
}
