"use client";

import { useOsActions } from "../../os/OsProvider";
import { CloseIcon, PlusIcon } from "../../ui/icons";
import { TitleBar } from "../../window/TitleBar";
import { useCirrusTabs } from "./CirrusTabsProvider";
import { getPage, type Tab } from "./tabsReducer";

/** The browser's title bar: its tabs, and a "new tab" button. */
export function TabStrip() {
  const { state, dispatch } = useCirrusTabs();
  const { closeApp } = useOsActions();

  const closeTab = (id: number) => {
    // Closing the last tab closes the browser, like in a real one.
    if (state.tabs.length === 1) closeApp("cirrus");
    dispatch({ type: "close", id });
  };

  return (
    <TitleBar className="h-11.5 items-end gap-1 bg-ink-200 pl-2.5">
      <div className="flex min-w-0 gap-1">
        {state.tabs.map((tab) => (
          <TabButton
            key={tab.id}
            tab={tab}
            active={tab.id === state.activeId}
            onSelect={() => dispatch({ type: "select", id: tab.id })}
            onClose={() => closeTab(tab.id)}
          />
        ))}
      </div>
      <button
        aria-label="New tab"
        onClick={() => dispatch({ type: "add", page: { kind: "newTab" } })}
        className="mb-1.25 ml-0.5 flex size-8 shrink-0 items-center justify-center rounded-small text-ink-700 transition-colors hover:bg-subtle"
      >
        <PlusIcon size={16} />
      </button>
      <div className="min-w-16 flex-1" />
    </TitleBar>
  );
}

type TabButtonProps = {
  tab: Tab;
  active: boolean;
  onSelect: () => void;
  onClose: () => void;
};

function TabButton({ tab, active, onSelect, onClose }: TabButtonProps) {
  const page = getPage(tab);
  const title = page.kind === "newTab" ? "New tab" : page.title;

  return (
    <div
      // Stop the middle button from starting auto-scroll, then use it to close.
      onMouseDown={(event) => {
        if (event.button === 1) event.preventDefault();
      }}
      onAuxClick={(event) => {
        if (event.button === 1) onClose();
      }}
      className={`flex h-9.5 w-57.5 min-w-12 items-center rounded-t-button ${
        active ? "bg-window text-ink-900" : "text-ink-700"
      }`}
    >
      <button
        onClick={onSelect}
        aria-current={active ? "page" : undefined}
        className="h-full min-w-0 flex-1 truncate rounded-t-button pl-3.5 text-left -outline-offset-2 text-label font-medium"
      >
        {title}
      </button>
      <button
        onClick={onClose}
        aria-label={`Close tab: ${title}`}
        className="mr-2 flex size-6 shrink-0 items-center justify-center rounded-small transition-colors hover:bg-subtle"
      >
        <CloseIcon />
      </button>
    </div>
  );
}
