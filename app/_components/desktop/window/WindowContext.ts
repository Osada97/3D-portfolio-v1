import { createContext, useContext } from "react";
import type { App } from "../os/apps";
import type { useWindowDrag } from "./useWindowDrag";

type WindowContextValue = {
  app: App;
  maximised: boolean;
  dragHandlers: ReturnType<typeof useWindowDrag>["handlers"];
};

export const WindowContext = createContext<WindowContextValue | null>(null);

export function useWindow() {
  const value = useContext(WindowContext);
  if (!value) throw new Error("useWindow must be used inside <Window>");
  return value;
}
