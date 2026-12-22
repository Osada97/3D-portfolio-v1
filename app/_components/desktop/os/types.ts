import type { AppId } from "./apps";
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
  /** What the app is showing, e.g. the slug of an Oread post. */
  route: string | null;
};

/** The glass panels that open from the taskbar. Only one shows at a time. */
export type PopoverId = "start" | "weather";

export type OsState = {
  windows: Record<AppId, WindowState>;
  /** App ids from back to front: the last one is on top. */
  order: AppId[];
  popover: PopoverId | null;
  /** The app shown in focus mode: full screen, on top of everything. */
  focusedFullscreen: AppId | null;
  /** The text in the taskbar search box. */
  query: string;
};

export type OsAction =
  | { type: "open"; id: AppId; route: string | null }
  | { type: "tap"; id: AppId }
  | { type: "focus"; id: AppId }
  | { type: "minimise"; id: AppId }
  | { type: "toggleMaximise"; id: AppId }
  | { type: "move"; id: AppId; position: Point }
  | { type: "navigate"; id: AppId; route: string | null }
  | { type: "startClosing"; id: AppId }
  | { type: "finishClosing"; id: AppId }
  | { type: "toggleFocusMode"; id: AppId }
  | { type: "exitFocusMode" }
  | { type: "fitWindows"; desk: DeskSize }
  | { type: "togglePopover"; popover: PopoverId }
  | { type: "closePopover" }
  | { type: "search"; query: string };
