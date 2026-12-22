"use client";

import { useRef, useState, type PointerEvent } from "react";
import type { WindowApp } from "../os/apps";
import { useDeskSize } from "../os/deskSize";
import { getDesktopScale } from "../os/desktopScale";
import { useOsActions } from "../os/OsProvider";
import type { Point } from "../os/types";
import { clampDrag } from "../os/windowFrame";

type Drag = { pointer: Point; origin: Point; scale: number; latest: Point };

const INTERACTIVE = "button, input, label, a";

/** True when the event came from a control, not from the bar itself. */
export function isOnControl(target: EventTarget) {
  return target instanceof Element && target.closest(INTERACTIVE) !== null;
}

/**
 * Drags a window by its title bar. The live position stays in this hook, so
 * only the window's frame re-renders; the OS state is updated on release.
 */
export function useWindowDrag(
  app: WindowApp,
  position: Point,
  maximised: boolean,
) {
  const { moveWindow } = useOsActions();
  const desk = useDeskSize();
  const drag = useRef<Drag | null>(null);
  const [livePosition, setLivePosition] = useState<Point | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || maximised || isOnControl(event.target)) return;

    // With capture, the bar keeps getting events when the pointer leaves it.
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      pointer: { x: event.clientX, y: event.clientY },
      origin: position,
      scale: getDesktopScale(event.currentTarget, desk.width),
      latest: position,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const current = drag.current;
    if (!current) return;

    const { pointer, origin, scale } = current;
    current.latest = clampDrag(
      app,
      {
        x: Math.round(origin.x + (event.clientX - pointer.x) / scale),
        y: Math.round(origin.y + (event.clientY - pointer.y) / scale),
      },
      desk,
    );
    setLivePosition(current.latest);
  };

  // Fires on release, and also if the browser cancels the gesture.
  const onLostPointerCapture = () => {
    if (!drag.current) return;
    moveWindow(app.id, drag.current.latest);
    drag.current = null;
    setLivePosition(null);
  };

  return {
    position: livePosition ?? position,
    dragging: livePosition !== null,
    handlers: { onPointerDown, onPointerMove, onLostPointerCapture },
  };
}
