"use client";

import { useEffect, useState } from "react";
import { BEZEL_MARGIN, SCREEN } from "../constants";
import { Desktop } from "../../desktop/Desktop";

const DESKTOP_WIDTH_PX = 1920;

export const FlatScreen = () => {
  const [zoom, setZoom] = useState(0);

  useEffect(() => {
    const fit = () => {
      const aspect = SCREEN.width / SCREEN.height;
      const screenPx =
        Math.min(window.innerWidth, window.innerHeight * aspect) / BEZEL_MARGIN;
      setZoom(screenPx / DESKTOP_WIDTH_PX);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  if (!zoom) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
      <div className="pointer-events-auto" style={{ zoom }}>
        <Desktop />
      </div>
    </div>
  );
};
