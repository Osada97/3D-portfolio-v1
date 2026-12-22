import { DESKTOP_WIDTH } from "./constants";

/** Marks the root element of the desktop, so its scale can be measured. */
export const DESKTOP_ROOT_ATTRIBUTE = "data-desktop-root";

/**
 * How many screen pixels one desktop pixel takes up. The desktop is shrunk by
 * CSS zoom (flat view) or a 3D transform (debug view), and the bounding box
 * reports the size after either of them.
 */
export function getDesktopScale(element: Element) {
  const root = element.closest(`[${DESKTOP_ROOT_ATTRIBUTE}]`);
  if (!root) return 1;
  return root.getBoundingClientRect().width / DESKTOP_WIDTH || 1;
}
