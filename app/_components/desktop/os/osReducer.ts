import { APPS, getApp, type App, type AppId } from "./apps";
import type { OsAction, OsState, WindowState } from "./types";
import { fitPosition } from "./windowFrame";

/** How a window is while it is closed, and so how it starts when it opens. */
function getClosedWindow(app: App) {
  return {
    open: false,
    closing: false,
    minimised: false,
    maximised: app.window.startMaximised,
  };
}

export function createInitialState(): OsState {
  const windows = Object.fromEntries(
    APPS.map((app) => [
      app.id,
      { ...getClosedWindow(app), position: null, route: null },
    ]),
  ) as OsState["windows"];

  return {
    windows,
    order: APPS.map((app) => app.id),
    popover: null,
    focusedFullscreen: null,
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

function leaveFocusMode(state: OsState): OsState {
  if (!state.focusedFullscreen) return state;
  return { ...state, focusedFullscreen: null };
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
    case "open": {
      // Another app cannot open behind focus mode, where nobody would see it.
      const stays = state.focusedFullscreen === action.id;
      return show(stays ? state : leaveFocusMode(state), action.id, {
        route: action.route,
      });
    }

    // A taskbar click: open, bring forward, or minimise if already in front.
    case "tap":
      if (!isVisible(state.windows[action.id])) return show(state, action.id);
      if (getFocusedApp(state) === action.id)
        return update(state, action.id, { minimised: true });
      return bringToFront(state, action.id);

    case "focus":
      return bringToFront(state, action.id);

    case "minimise":
      return update(leaveFocusMode(state), action.id, { minimised: true });

    case "toggleMaximise":
      return update(state, action.id, {
        maximised: !state.windows[action.id].maximised,
      });

    case "move":
      return update(state, action.id, { position: action.position });

    case "navigate":
      return update(state, action.id, { route: action.route });

    case "startClosing":
      return update(leaveFocusMode(state), action.id, { closing: true });

    // Ignored if the app was opened again while it was fading out.
    case "finishClosing":
      if (!state.windows[action.id].closing) return state;
      return update(state, action.id, getClosedWindow(getApp(action.id)));

    case "toggleFocusMode":
      if (state.focusedFullscreen === action.id) return leaveFocusMode(state);
      return {
        ...bringToFront(closePopover(state), action.id),
        focusedFullscreen: action.id,
      };

    case "exitFocusMode":
      return leaveFocusMode(state);

    // The desktop changed size: bring back windows that are now outside it.
    case "fitWindows":
      return APPS.reduce((next, app) => {
        const { position } = next.windows[app.id];
        if (!position) return next;
        return update(next, app.id, {
          position: fitPosition(app, position, action.desk),
        });
      }, state);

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
