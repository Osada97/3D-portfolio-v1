"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { getApp, type AppId, type SiteAppId, type WindowAppId } from "./apps";
import { WINDOW_CLOSE_MS } from "./constants";
import type { DeskSize } from "./deskSize";
import { prefersReducedMotion } from "./motion";
import { createInitialState, osReducer } from "./osReducer";
import type { OsAction, OsState, Point, PopoverId } from "./types";

type OpenOptions = {
  /** The element that was clicked. A site grows out of it. */
  from?: Element;
  /** The page of a site to open, instead of its home page. */
  url?: string;
};

function createActions(
  dispatch: (action: OsAction) => void,
  router: ReturnType<typeof useRouter>,
) {
  return {
    /** Opens a window, or goes to the address of a site. */
    openApp: (id: AppId, { from, url }: OpenOptions = {}) => {
      const app = getApp(id);
      if (app.presentation === "window") {
        dispatch({ type: "open", id: app.id });
        return;
      }
      const origin = from?.getBoundingClientRect() ?? null;
      dispatch({ type: "openSite", origin });
      router.push(url ?? app.route);
    },
    /** Tells the OS which address the browser shows now. */
    visit: (url: string) => dispatch({ type: "visit", url }),
    /** Forgets a site, so its taskbar button is off again. */
    quitSite: (id: SiteAppId) => dispatch({ type: "quitSite", id }),
    tapApp: (id: WindowAppId) => dispatch({ type: "tap", id }),
    focusApp: (id: WindowAppId) => dispatch({ type: "focus", id }),
    minimiseApp: (id: WindowAppId) => dispatch({ type: "minimise", id }),
    toggleMaximise: (id: WindowAppId) =>
      dispatch({ type: "toggleMaximise", id }),
    moveWindow: (id: WindowAppId, position: Point) =>
      dispatch({ type: "move", id, position }),
    toggleFocusMode: (id: WindowAppId) =>
      dispatch({ type: "toggleFocusMode", id }),
    exitFocusMode: () => dispatch({ type: "exitFocusMode" }),
    /** Call this when the desktop changes size. */
    fitWindows: (desk: DeskSize) => dispatch({ type: "fitWindows", desk }),
    togglePopover: (popover: PopoverId) =>
      dispatch({ type: "togglePopover", popover }),
    closePopover: () => dispatch({ type: "closePopover" }),
    search: (query: string) => dispatch({ type: "search", query }),
    /** Plays the fade-out first, then removes the window. */
    closeApp: (id: WindowAppId) => {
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
  const router = useRouter();
  const actions = useMemo(() => createActions(dispatch, router), [router]);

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
