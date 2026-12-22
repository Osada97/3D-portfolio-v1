import { APPS, type AppId } from "./apps";
import { MIN_VISIBLE, WORK_AREA } from "./constants";
import type { OsAction, OsState, Point, WindowState } from "./types";

export function createInitialState(): OsState {
  const windows = Object.fromEntries(
    APPS.map(({ id, window }) => [
      id,
      {
        open: false,
        closing: false,
        minimised: false,
        maximised: false,
        position: { x: window.x, y: window.y },
        route: null,
      },
    ]),
  ) as OsState["windows"];

  return {
    windows,
    order: APPS.map((app) => app.id),
    popover: null,
    query: "",
  };
}

export function isVisible(window: WindowState) {
  return window.open && !window.closing && !window.minimised;
}

/** The front-most window the user can see, or null when there is none. */
export function getFocusedApp(state: OsState): AppId | null {
  return state.order.findLast((id) => isVisible(state.windows[id])) ?? null;
}

/** Never off the top edge, and never so far out that it cannot be grabbed. */
export function clampPosition({ x, y }: Point, width: number): Point {
  return {
    x: Math.min(
      Math.max(x, MIN_VISIBLE.x - width),
      WORK_AREA.width - MIN_VISIBLE.x,
    ),
    y: Math.min(Math.max(y, 0), WORK_AREA.height - MIN_VISIBLE.y),
  };
}

function update(
  state: OsState,
  id: AppId,
  patch: Partial<WindowState>,
): OsState {
  return {
    ...state,
    windows: { ...state.windows, [id]: { ...state.windows[id], ...patch } },
  };
}

function bringToFront(state: OsState, id: AppId): OsState {
  if (state.order.at(-1) === id) return state;
  return {
    ...state,
    order: [...state.order.filter((other) => other !== id), id],
  };
}

function closePopover(state: OsState): OsState {
  if (!state.popover) return state;
  return { ...state, popover: null, query: "" };
}

function show(state: OsState, id: AppId, patch: Partial<WindowState> = {}) {
  return bringToFront(
    update(closePopover(state), id, {
      open: true,
      closing: false,
      minimised: false,
      ...patch,
    }),
    id,
  );
}

export function osReducer(state: OsState, action: OsAction): OsState {
  switch (action.type) {
    case "open":
      return show(state, action.id, { route: action.route });

    // A taskbar click: open, bring forward, or minimise if already in front.
    case "tap":
      if (!isVisible(state.windows[action.id])) return show(state, action.id);
      if (getFocusedApp(state) === action.id)
        return update(state, action.id, { minimised: true });
      return bringToFront(state, action.id);

    case "focus":
      return bringToFront(state, action.id);

    case "minimise":
      return update(state, action.id, { minimised: true });

    case "toggleMaximise":
      return update(state, action.id, {
        maximised: !state.windows[action.id].maximised,
      });

    case "move":
      return update(state, action.id, { position: action.position });

    case "navigate":
      return update(state, action.id, { route: action.route });

    case "startClosing":
      return update(state, action.id, { closing: true });

    // Ignored if the app was opened again while it was fading out.
    case "finishClosing":
      if (!state.windows[action.id].closing) return state;
      return update(state, action.id, {
        open: false,
        closing: false,
        minimised: false,
        maximised: false,
      });

    case "togglePopover":
      return state.popover === action.popover
        ? closePopover(state)
        : { ...state, popover: action.popover, query: "" };

    case "closePopover":
      return closePopover(state);

    // Typing in the taskbar shows its results in the Start menu.
    case "search":
      return { ...state, popover: "start", query: action.query };
  }
}
