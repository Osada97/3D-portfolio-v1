import { createContext, useContext } from "react";
import { TASKBAR_HEIGHT } from "./constants";

/** The size of the desktop in its own pixels, before it is scaled. */
export type DeskSize = { width: number; height: number };

/** The flat view picks a size that fits the browser. 3D uses this default. */
export const DeskSizeContext = createContext<DeskSize>({
  width: 1920,
  height: 1080,
});

export const useDeskSize = () => useContext(DeskSizeContext);

/** Windows live above the taskbar. */
export function getWorkArea({ width, height }: DeskSize): DeskSize {
  return { width, height: height - TASKBAR_HEIGHT };
}
