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

  return { windows, order: APPS.map((app) => app.id) };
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

function show(state: OsState, id: AppId, patch: Partial<WindowState> = {}) {
  return bringToFront(
    update(state, id, {
      open: true,
      closing: false,
      minimised: false,
      ...patch,
    }),
    id,
  );
}

export function osReducer(state: OsState, action: OsAction): OsState {
  const { id } = action;

  switch (action.type) {
    case "open":
      return show(state, id, { route: action.route });

    // A taskbar click: open, bring forward, or minimise if already in front.
    case "tap":
      if (!isVisible(state.windows[id])) return show(state, id);
      if (getFocusedApp(state) === id)
        return update(state, id, { minimised: true });
      return bringToFront(state, id);

    case "focus":
      return bringToFront(state, id);

    case "minimise":
      return update(state, id, { minimised: true });

    case "toggleMaximise":
      return update(state, id, { maximised: !state.windows[id].maximised });

    case "move":
      return update(state, id, { position: action.position });

    case "navigate":
      return update(state, id, { route: action.route });

    case "startClosing":
      return update(state, id, { closing: true });

    // Ignored if the app was opened again while it was fading out.
    case "finishClosing":
      if (!state.windows[id].closing) return state;
      return update(state, id, {
        open: false,
        closing: false,
        minimised: false,
        maximised: false,
      });
  }
}
