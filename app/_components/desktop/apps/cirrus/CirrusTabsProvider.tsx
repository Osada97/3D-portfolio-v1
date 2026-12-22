"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  createInitialTabs,
  tabsReducer,
  type TabsAction,
  type TabsState,
} from "./tabsReducer";

type TabsContextValue = { state: TabsState; dispatch: Dispatch<TabsAction> };

const TabsContext = createContext<TabsContextValue | null>(null);

/** Lives outside the window, so the tabs are still there after closing it. */
export function CirrusTabsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(tabsReducer, null, createInitialTabs);
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <TabsContext value={value}>{children}</TabsContext>;
}

export function useCirrusTabs() {
  const value = useContext(TabsContext);
  if (!value)
    throw new Error("useCirrusTabs must be used inside <CirrusTabsProvider>");
  return value;
}
