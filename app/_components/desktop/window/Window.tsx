"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { App } from "../os/apps";
import { WORK_AREA } from "../os/constants";
import { useOsActions } from "../os/OsProvider";
import type { WindowState } from "../os/types";
import { useWindowDrag } from "./useWindowDrag";
import { WindowContext } from "./WindowContext";

type Props = {
  app: App;
  state: WindowState;
  /** 0 is the back-most window. */
  layer: number;
  children: ReactNode;
};

/** The frame around an app: position, size, stacking and animations. */
export function Window({ app, state, layer, children }: Props) {
  const { maximised, minimised, closing } = state;
  const { focusApp } = useOsActions();
  const { position, dragging, handlers } = useWindowDrag(
    app,
    state.position,
    maximised,
  );
  const frame = useRef<HTMLElement>(null);

  // Move the keyboard into a window when it appears.
  useEffect(() => {
    if (!minimised) frame.current?.focus({ preventScroll: true });
  }, [minimised]);

  const { width, height } = app.window;
  const box = maximised
    ? { left: 0, top: 0, ...WORK_AREA }
    : { left: position.x, top: position.y, width, height };

  return (
    <section
      ref={frame}
      tabIndex={-1}
      hidden={minimised}
      aria-label={app.label}
      onPointerDown={() => focusApp(app.id)}
      onFocus={() => focusApp(app.id)}
      style={{ ...box, zIndex: layer }}
      className={`absolute flex flex-col overflow-clip border border-window-border bg-window text-ink-900 shadow-window outline-none ${
        maximised ? "rounded-none" : "rounded-window"
      } ${closing ? "animate-window-out" : "animate-window-in"} ${
        dragging
          ? ""
          : "transition-[left,top,width,height,border-radius] duration-220"
      }`}
    >
      <WindowContext value={{ app, maximised, dragHandlers: handlers }}>
        {children}
      </WindowContext>
    </section>
  );
}
