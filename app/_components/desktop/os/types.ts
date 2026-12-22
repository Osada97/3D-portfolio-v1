import type { SiteAppId, WindowAppId } from "./apps";
import type { DeskSize } from "./deskSize";

export type Point = { x: number; y: number };

export type WindowState = {
  open: boolean;
  /** True while the fade-out plays, just before the window is removed. */
  closing: boolean;
  minimised: boolean;
  maximised: boolean;
  /** In desktop pixels, or null until the window is moved. */
  position: Point | null;
};

export type SiteState = {
  /** Open or minimised. The taskbar shows a dash under its button. */
  running: boolean;
  /** The last page that was open, so the taskbar can go back to it. */
  url: string;
};

/** Where something is in the browser window, in real pixels. */
export type Rect = Pick<DOMRect, "top" | "right" | "bottom" | "left">;

/** The glass panels that open from the taskbar. Only one shows at a time. */
export type PopoverId = "start" | "weather";

export type OsState = {
  windows: Record<WindowAppId, WindowState>;
  /** Window ids from back to front: the last one is on top. */
  order: WindowAppId[];
  popover: PopoverId | null;
  /** The app shown in focus mode: full screen, on top of everything. */
  focusedFullscreen: WindowAppId | null;
  sites: Record<SiteAppId, SiteState>;
  /** The site that covers the desktop now, or null when you see the monitor. */
  activeSite: SiteAppId | null;
  /** What was clicked to open a site. The site grows out of this place. */
  siteOrigin: Rect | null;
  /** The address of the monitor view, to go back to from a site. */
  sceneUrl: string;
  /** The text in the taskbar search box. */
  query: string;
};

export type OsAction =
  | { type: "open"; id: WindowAppId }
  | { type: "tap"; id: WindowAppId }
  | { type: "focus"; id: WindowAppId }
  | { type: "minimise"; id: WindowAppId }
  | { type: "toggleMaximise"; id: WindowAppId }
  | { type: "move"; id: WindowAppId; position: Point }
  | { type: "startClosing"; id: WindowAppId }
  | { type: "finishClosing"; id: WindowAppId }
  | { type: "toggleFocusMode"; id: WindowAppId }
  | { type: "exitFocusMode" }
  | { type: "fitWindows"; desk: DeskSize }
  | { type: "openSite"; origin: Rect | null }
  | { type: "visit"; url: string }
  | { type: "quitSite"; id: SiteAppId }
  | { type: "togglePopover"; popover: PopoverId }
  | { type: "closePopover" }
  | { type: "search"; query: string };
