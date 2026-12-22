/** Marks the monitor and desktop, so a site can animate them. */
export const SCENE_ATTRIBUTE = "data-ozora-scene";

/** Sent when Back or Forward is pressed, before the router knows about it. */
export const HISTORY_EVENT = "ozora:history";

/** How long a site takes to grow or shrink. */
export const SITE_MOVE_MS = 450;
/** A plain fade, when there is nothing to grow from or motion is reduced. */
export const SITE_FADE_MS = 200;

/** Matches --ease-soft in globals.css. */
export const SITE_EASING = "cubic-bezier(0.2, 0.8, 0.2, 1)";
/** Matches --radius-window in globals.css. */
export const SITE_RADIUS = "18px";
