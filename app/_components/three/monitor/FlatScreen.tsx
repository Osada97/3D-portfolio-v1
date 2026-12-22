"use client";

import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { DeskSizeContext } from "../../desktop/os/deskSize";
import {
  BEZEL_MARGIN,
  MAX_DESK_WIDTH,
  MIN_DESK_WIDTH,
  SCREEN,
  UI_ZOOM_TARGET,
} from "../constants";

/** The width of the monitor's screen on the page, inside the bezel. */
function getScreenWidth() {
  const aspect = SCREEN.width / SCREEN.height;
  return (
    Math.min(window.innerWidth, window.innerHeight * aspect) / BEZEL_MARGIN
  );
}

/**
 * Like the 125% or 150% display setting in Windows. A small screen gets a
 * desktop with fewer pixels, so it is shrunk less and the text stays readable.
 */
function getDeskWidth(screenPx: number) {
  const ideal = Math.round(screenPx / UI_ZOOM_TARGET);
  return Math.min(Math.max(ideal, MIN_DESK_WIDTH), MAX_DESK_WIDTH);
}

export const FlatScreen = ({ children }: { children: ReactNode }) => {
  const [screenPx, setScreenPx] = useState(0);

  useEffect(() => {
    const fit = () => setScreenPx(getScreenWidth());
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const width = getDeskWidth(screenPx);
  const desk = useMemo(() => ({ width, height: (width * 9) / 16 }), [width]);

  if (!screenPx) return null;

  // The theme uses --desk-zoom to keep small text above a readable size.
  const zoom = screenPx / width;
  const style = { zoom, "--desk-zoom": zoom } as CSSProperties;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
      <div className="pointer-events-auto" style={style}>
        <DeskSizeContext value={desk}>{children}</DeskSizeContext>
      </div>
    </div>
  );
};
