"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { FocusLayer } from "../focus/FocusLayer";
import { usePresence } from "../focus/usePresence";
import type { WindowApp } from "../os/apps";
import { DOCK_ICON_SIZE, WINDOW_CLOSE_MS } from "../os/constants";
import { getWorkArea, useDeskSize } from "../os/deskSize";
import { getDockPosition } from "../os/dockPosition";
import { useOsActions } from "../os/OsProvider";
import type { WindowState } from "../os/types";
import { getStartPosition, getWindowSize } from "../os/windowFrame";
import { useWindowDrag } from "./useWindowDrag";
import { WindowContext } from "./WindowContext";

type Props = {
  app: WindowApp;
  state: WindowState;
  /** 0 is the back-most window. */
  layer: number;
  inFocusMode: boolean;
  children: ReactNode;
};

/**
 * The element an app is drawn into. It stays the same for as long as the
 * window is open, so the app keeps its state when the element is moved.
 */
function createContentElement() {
  const element = document.createElement("div");
  element.className = "flex min-h-0 flex-1 flex-col";
  return element;
}

/** The frame around an app: position, size, stacking and animations. */
export function Window({ app, state, layer, inFocusMode, children }: Props) {
  const { maximised, minimised, closing } = state;
  const { focusApp } = useOsActions();
  const desk = useDeskSize();
  const { position, dragging, handlers } = useWindowDrag(
    app,
    state.position ?? getStartPosition(app, desk),
    maximised,
  );
  const frame = useRef<HTMLElement>(null);
  const home = useRef<HTMLDivElement>(null);
  const [content] = useState(createContentElement);
  const focusLayer = usePresence(inFocusMode, WINDOW_CLOSE_MS);
  const away = focusLayer.present;

  useLayoutEffect(() => home.current?.append(content), [content]);

  // A minimised window flies to its taskbar button, so find out where that is.
  useLayoutEffect(() => {
    const element = frame.current;
    const dock = element && getDockPosition(element, app.id, desk.width);
    if (!dock) return;
    element.style.setProperty("--dock-x", `${dock.x}px`);
    element.style.setProperty("--dock-y", `${dock.y}px`);
  }, [app.id, minimised, desk.width]);

  // Move the keyboard into a window when it appears.
  useEffect(() => {
    if (!minimised && !away) frame.current?.focus({ preventScroll: true });
  }, [minimised, away]);

  const box = maximised
    ? { left: 0, top: 0, ...getWorkArea(desk) }
    : { left: position.x, top: position.y, ...getWindowSize(app, desk) };

  // From the centre of the window to the button, shrinking to the icon's size.
  const minimisedStyle = {
    translate: `calc(var(--dock-x) - ${box.left + box.width / 2}px) calc(var(--dock-y) - ${box.top + box.height / 2}px)`,
    scale: DOCK_ICON_SIZE / box.width,
  };

  return (
    <section
      ref={frame}
      tabIndex={-1}
      inert={minimised}
      aria-label={app.label}
      onPointerDown={() => focusApp(app.id)}
      onFocus={() => focusApp(app.id)}
      style={{ ...box, zIndex: layer, ...(minimised && minimisedStyle) }}
      className={`absolute flex flex-col overflow-clip border border-window-border bg-window text-ink-900 shadow-window outline-none ${
        maximised ? "rounded-none" : "rounded-window"
      } ${
        // Empty while its app is in focus mode, then it appears again.
        away
          ? "invisible"
          : closing
            ? "animate-window-out"
            : "animate-window-in"
      } ${dragging ? "" : minimised ? "window-minimised" : "window-motion"}`}
    >
      <div ref={home} className="flex min-h-0 flex-1 flex-col" />
      {createPortal(
        <WindowContext
          value={{ app, maximised, inFocusMode, dragHandlers: handlers }}
        >
          {children}
        </WindowContext>,
        content,
      )}
      {away && (
        <FocusLayer
          app={app}
          content={content}
          home={home}
          leaving={focusLayer.leaving}
        />
      )}
    </section>
  );
}
