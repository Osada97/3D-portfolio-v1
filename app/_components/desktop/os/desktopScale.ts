import type { Rect } from "./types";

/** Marks the root element of the desktop, so its scale can be measured. */
export const DESKTOP_ROOT_ATTRIBUTE = "data-desktop-root";

/** Where the monitor's screen is on the page, or null when it is not drawn. */
export function getScreenRect(): Rect | null {
  const root = document.querySelector(`[${DESKTOP_ROOT_ATTRIBUTE}]`);
  return root?.getBoundingClientRect() ?? null;
}

export function getDesktopRoot(element: Element) {
  return element.closest(`[${DESKTOP_ROOT_ATTRIBUTE}]`);
}

/**
 * How many screen pixels one desktop pixel takes up. The desktop is shrunk by
 * CSS zoom (flat view) or a 3D transform (debug view), and the bounding box
 * reports the size after either of them.
 */
export function getDesktopScale(element: Element, deskWidth: number) {
  const root = getDesktopRoot(element);
  if (!root) return 1;
  return root.getBoundingClientRect().width / deskWidth || 1;
}
