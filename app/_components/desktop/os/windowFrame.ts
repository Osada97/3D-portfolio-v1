import type { WindowApp } from "./apps";
import { MIN_VISIBLE } from "./constants";
import { getWorkArea, type DeskSize } from "./deskSize";
import type { Point } from "./types";

const limit = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** A window takes a share of the desktop, but not more than its design size. */
export function getWindowSize({ window }: WindowApp, desk: DeskSize): DeskSize {
  return {
    width: Math.round(Math.min(window.maxWidth, window.width * desk.width)),
    height: Math.round(Math.min(window.maxHeight, window.height * desk.height)),
  };
}

/** The nearest place where the whole window is on the desktop. */
export function fitPosition(
  app: WindowApp,
  position: Point,
  desk: DeskSize,
): Point {
  const area = getWorkArea(desk);
  const size = getWindowSize(app, desk);
  return {
    x: limit(position.x, 0, area.width - size.width),
    y: limit(position.y, 0, area.height - size.height),
  };
}

/** Where a window opens before anyone has moved it. */
export function getStartPosition(app: WindowApp, desk: DeskSize): Point {
  const { x, y } = app.window;
  const start = {
    x: Math.round(x * desk.width),
    y: Math.round(y * desk.height),
  };
  return fitPosition(app, start, desk);
}

/**
 * The limits while dragging: never off the top edge, and never so far out that
 * the window cannot be grabbed again.
 */
export function clampDrag(
  app: WindowApp,
  { x, y }: Point,
  desk: DeskSize,
): Point {
  const area = getWorkArea(desk);
  const { width } = getWindowSize(app, desk);
  return {
    x: limit(x, MIN_VISIBLE.x - width, area.width - MIN_VISIBLE.x),
    y: limit(y, 0, area.height - MIN_VISIBLE.y),
  };
}
