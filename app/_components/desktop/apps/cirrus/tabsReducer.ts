export type Page =
  { kind: "newTab" } | { kind: "external"; title: string; url: string };

export type Tab = {
  id: number;
  /** Every page visited in this tab, and which of them is showing. */
  history: Page[];
  index: number;
  /** Goes up on every reload, which makes React build the page again. */
  reloads: number;
};

export type TabsState = { tabs: Tab[]; activeId: number; nextId: number };

export type TabsAction =
  | { type: "add"; page: Page }
  | { type: "close"; id: number }
  | { type: "select"; id: number }
  | { type: "visit"; page: Page }
  | { type: "go"; step: -1 | 1 }
  | { type: "reload" };

function addTab({ tabs, nextId }: TabsState, page: Page): TabsState {
  return {
    tabs: [...tabs, { id: nextId, history: [page], index: 0, reloads: 0 }],
    activeId: nextId,
    nextId: nextId + 1,
  };
}

export function createInitialTabs(): TabsState {
  return addTab({ tabs: [], activeId: 0, nextId: 1 }, { kind: "newTab" });
}

export function getActiveTab(state: TabsState) {
  return state.tabs.find((tab) => tab.id === state.activeId) ?? state.tabs[0];
}

export function getPage(tab: Tab) {
  return tab.history[tab.index];
}

function updateActive(state: TabsState, change: (tab: Tab) => Tab): TabsState {
  return {
    ...state,
    tabs: state.tabs.map((tab) =>
      tab.id === state.activeId ? change(tab) : tab,
    ),
  };
}

export function tabsReducer(state: TabsState, action: TabsAction): TabsState {
  switch (action.type) {
    case "add":
      return addTab(state, action.page);

    case "close": {
      const tabs = state.tabs.filter((tab) => tab.id !== action.id);
      const last = tabs.at(-1);
      // There is always one tab, ready for the next time Cirrus opens.
      if (!last) return addTab({ ...state, tabs }, { kind: "newTab" });
      const activeId = action.id === state.activeId ? last.id : state.activeId;
      return { ...state, tabs, activeId };
    }

    case "select":
      return { ...state, activeId: action.id };

    // A new page replaces everything "forward" of the current one.
    case "visit":
      return updateActive(state, (tab) => {
        const history = [...tab.history.slice(0, tab.index + 1), action.page];
        return { ...tab, history, index: history.length - 1 };
      });

    case "go":
      return updateActive(state, (tab) => {
        const index = tab.index + action.step;
        return tab.history[index] ? { ...tab, index } : tab;
      });

    case "reload":
      return updateActive(state, (tab) => ({
        ...tab,
        reloads: tab.reloads + 1,
      }));
  }
}
