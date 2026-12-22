import type { AppId } from "./apps";
import { getDesktopRoot, getDesktopScale } from "./desktopScale";
import type { Point } from "./types";

/** Marks the taskbar button of an app, so its window can find it. */
export const DOCK_BUTTON_ATTRIBUTE = "data-dock-button";

/** The centre of an app's taskbar button, in desktop pixels. */
export function getDockPosition(
  element: Element,
  id: AppId,
  deskWidth: number,
): Point | null {
  const root = getDesktopRoot(element);
  const button = root?.querySelector(`[${DOCK_BUTTON_ATTRIBUTE}="${id}"]`);
  if (!root || !button) return null;

  const scale = getDesktopScale(element, deskWidth);
  const desktop = root.getBoundingClientRect();
  const { left, top, width, height } = button.getBoundingClientRect();
  return {
    x: (left + width / 2 - desktop.left) / scale,
    y: (top + height / 2 - desktop.top) / scale,
  };
}
