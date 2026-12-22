"use client";

import { resolveInput } from "./address";
import { useCirrusTabs } from "./CirrusTabsProvider";
import { NewTabPage } from "./NewTabPage";
import { TabStrip } from "./TabStrip";
import { getActiveTab, getPage } from "./tabsReducer";
import { Toolbar } from "./Toolbar";
import { WebPage } from "./WebPage";

/** The browser. Websites open inside it when they allow that. */
export function Cirrus() {
  const { state, dispatch } = useCirrusTabs();
  const activeTab = getActiveTab(state);

  const visit = (input: string) => {
    const page = resolveInput(input);
    if (page) dispatch({ type: "visit", page });
  };

  return (
    <>
      <TabStrip />
      <Toolbar tab={activeTab} onVisit={visit} />
      <div className="min-h-0 flex-1 bg-ink-100">
        {/* Every tab stays on the page, so a website is not loaded again when
            you come back to its tab. */}
        {state.tabs.map((tab) => {
          const page = getPage(tab);
          return (
            <div
              key={`${tab.id}:${tab.index}:${tab.reloads}`}
              hidden={tab.id !== activeTab.id}
              className="h-full overflow-auto"
            >
              {page.kind === "newTab" ? (
                <NewTabPage onVisit={visit} />
              ) : (
                <WebPage url={page.url} title={page.title} />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
