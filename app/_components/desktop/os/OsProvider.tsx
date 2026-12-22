"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { AppId } from "./apps";
import { WINDOW_CLOSE_MS } from "./constants";
import type { DeskSize } from "./deskSize";
import { prefersReducedMotion } from "./motion";
import { createInitialState, osReducer } from "./osReducer";
import type { OsAction, OsState, Point, PopoverId } from "./types";

function createActions(dispatch: (action: OsAction) => void) {
  return {
    /** Opens an app. `route` says what to show; null is the app's home. */
    openApp: (id: AppId, route: string | null = null) =>
      dispatch({ type: "open", id, route }),
    tapApp: (id: AppId) => dispatch({ type: "tap", id }),
    focusApp: (id: AppId) => dispatch({ type: "focus", id }),
    minimiseApp: (id: AppId) => dispatch({ type: "minimise", id }),
    toggleMaximise: (id: AppId) => dispatch({ type: "toggleMaximise", id }),
    moveWindow: (id: AppId, position: Point) =>
      dispatch({ type: "move", id, position }),
    navigate: (id: AppId, route: string | null) =>
      dispatch({ type: "navigate", id, route }),
    toggleFocusMode: (id: AppId) => dispatch({ type: "toggleFocusMode", id }),
    exitFocusMode: () => dispatch({ type: "exitFocusMode" }),
    /** Call this when the desktop changes size. */
    fitWindows: (desk: DeskSize) => dispatch({ type: "fitWindows", desk }),
    togglePopover: (popover: PopoverId) =>
      dispatch({ type: "togglePopover", popover }),
    closePopover: () => dispatch({ type: "closePopover" }),
    search: (query: string) => dispatch({ type: "search", query }),
    /** Plays the fade-out first, then removes the window. */
    closeApp: (id: AppId) => {
      dispatch({ type: "startClosing", id });
      setTimeout(
        () => dispatch({ type: "finishClosing", id }),
        prefersReducedMotion() ? 0 : WINDOW_CLOSE_MS,
      );
    },
  };
}

type OsActions = ReturnType<typeof createActions>;

// Two contexts, so a component that only needs actions (which never change)
// does not re-render every time a window moves.
const StateContext = createContext<OsState | null>(null);
const ActionsContext = createContext<OsActions | null>(null);

export function OsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(osReducer, null, createInitialState);
  const actions = useMemo(() => createActions(dispatch), []);

  return (
    <ActionsContext value={actions}>
      <StateContext value={state}>{children}</StateContext>
    </ActionsContext>
  );
}

export function useOsState() {
  const state = useContext(StateContext);
  if (!state) throw new Error("useOsState must be used inside <OsProvider>");
  return state;
}

export function useOsActions() {
  const actions = useContext(ActionsContext);
  if (!actions)
    throw new Error("useOsActions must be used inside <OsProvider>");
  return actions;
}
