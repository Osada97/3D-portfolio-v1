"use client";

import { useEffect } from "react";
import { useOsActions, useOsState } from "../os/OsProvider";
import { getFocusedApp } from "../os/osReducer";

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  );
}

/** F turns focus mode on or off for the window in front. Esc leaves it. */
export function useFocusModeKeys() {
  const state = useOsState();
  const { toggleFocusMode, exitFocusMode } = useOsActions();
  const { focusedFullscreen, popover } = state;
  const appInFront = focusedFullscreen ?? getFocusedApp(state);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && focusedFullscreen) return exitFocusMode();

      const isShortcut = event.ctrlKey || event.metaKey || event.altKey;
      if (event.key.toLowerCase() !== "f" || isShortcut || event.repeat) return;
      if (isTyping(event.target) || popover || !appInFront) return;
      event.preventDefault();
      toggleFocusMode(appInFront);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [focusedFullscreen, popover, appInFront, toggleFocusMode, exitFocusMode]);
}
