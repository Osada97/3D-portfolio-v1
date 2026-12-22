"use client";

import { useState } from "react";
import { resolveInput } from "./address";
import { useCirrusTabs } from "./CirrusTabsProvider";
import { ExternalPage } from "./ExternalPage";
import { NewTabPage } from "./NewTabPage";
import { TabStrip } from "./TabStrip";
import { getActiveTab, getPage } from "./tabsReducer";
import { Toolbar } from "./Toolbar";

/** The browser. Real sites open in a real tab, because most block iframes. */
export function Cirrus() {
  const { state, dispatch } = useCirrusTabs();
  const [reloads, setReloads] = useState(0);
  const tab = getActiveTab(state);
  const page = getPage(tab);

  const visit = (input: string) => {
    const target = resolveInput(input);
    if (!target) return;
    if (target.kind === "external") {
      window.open(target.url, "_blank", "noopener,noreferrer");
    }
    dispatch({ type: "visit", page: target });
  };

  return (
    <>
      <TabStrip />
      <Toolbar
        tab={tab}
        onVisit={visit}
        onReload={() => setReloads((count) => count + 1)}
      />
      <div
        key={`${tab.id}:${tab.index}:${reloads}`}
        className="min-h-0 flex-1 overflow-auto bg-ink-100"
      >
        {page.kind === "newTab" ? (
          <NewTabPage onVisit={visit} />
        ) : (
          <ExternalPage url={page.url} />
        )}
      </div>
    </>
  );
}
