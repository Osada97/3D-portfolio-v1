/** The desktop is always laid out at this width, then scaled to the monitor. */
export const DESKTOP_WIDTH = 1920;
export const DESKTOP_HEIGHT = 1080;

/** Windows live above the taskbar, which takes the bottom 96px. */
export const WORK_AREA = {
  width: DESKTOP_WIDTH,
  height: DESKTOP_HEIGHT - 96,
};

/** How much of a window must stay on screen, so it can be dragged back. */
export const MIN_VISIBLE = { x: 160, y: 46 };

/** Matches --animate-window-out in globals.css. */
export const WINDOW_CLOSE_MS = 160;
