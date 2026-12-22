"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { createPortal } from "react-dom";
import type { App } from "../os/apps";
import { useOsActions } from "../os/OsProvider";
import { AppIcon } from "../ui/AppIcon";
import { moveKeepingState } from "./moveKeepingState";

/** Put this on the part of an app that should get the arrow keys. */
export const FOCUS_TARGET = { "data-focus-target": "" };

type Props = {
  app: App;
  /** The element that holds the running app. */
  content: HTMLElement;
  /** The place in the window where the app goes back to. */
  home: RefObject<HTMLElement | null>;
  leaving: boolean;
};

/**
 * Focus mode: one app fills the browser at its real size (zoom 1), so it is
 * easy to read. The app itself is not built again. Its element is moved here,
 * and moved back to the window at the end.
 *
 * Phase 2: the camera can fly into the monitor's screen first, and this layer
 * can open when it arrives.
 */
export function FocusLayer({ app, content, home, leaving }: Props) {
  const { exitFocusMode } = useOsActions();
  const panel = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);

  // React runs this clean-up just before it removes the layer from the page.
  useLayoutEffect(() => {
    const homeElement = home.current;
    if (slot.current) moveKeepingState(content, slot.current);
    return () => {
      if (homeElement) moveKeepingState(content, homeElement);
    };
  }, [content, home]);

  // Move the keyboard here, so the arrow keys scroll the page.
  useEffect(() => {
    const target = content.querySelector<HTMLElement>("[data-focus-target]");
    (target ?? panel.current)?.focus({ preventScroll: true });
  }, [content]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${app.label} in focus mode`}
      className="fixed inset-0 z-1100 select-none"
    >
      <div
        className={`absolute inset-0 bg-backdrop ${
          leaving ? "animate-fade-out" : "animate-fade"
        }`}
      />
      <div
        ref={panel}
        tabIndex={-1}
        className={`relative flex h-full flex-col bg-window text-ink-900 outline-none ${
          leaving ? "animate-window-out" : "animate-window-in"
        }`}
      >
        <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-ink-200 bg-ink-100 pr-2 pl-4">
          <AppIcon src={app.icon} size={22} />
          <span className="flex-1 text-ui font-semibold">{app.label}</span>
          <button
            onClick={exitFocusMode}
            className="flex h-8 items-center gap-2 rounded-button px-3 text-ui font-medium text-ink-700 transition-colors hover:bg-ink-200"
          >
            Exit focus
            <kbd className="rounded-small border border-ink-400 px-1.5 font-sans text-caption">
              Esc
            </kbd>
          </button>
        </div>
        <div ref={slot} className="flex min-h-0 flex-1 flex-col" />
      </div>
    </div>,
    document.body,
  );
}
