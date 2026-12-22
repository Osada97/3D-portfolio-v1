"use client";

import { useState, type ReactNode } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LockIcon,
  OpenOutsideIcon,
  ReloadIcon,
} from "../../ui/icons";
import { getAddress } from "./address";
import { useCirrusTabs } from "./CirrusTabsProvider";
import { getPage, type Tab } from "./tabsReducer";

type Props = {
  tab: Tab;
  onVisit: (input: string) => void;
};

export function Toolbar({ tab, onVisit }: Props) {
  const { dispatch } = useCirrusTabs();
  const page = getPage(tab);

  return (
    <div className="flex h-13 shrink-0 items-center gap-1 border-b border-ink-200 bg-window px-2.5 text-ink-600">
      <ToolbarButton
        label="Back"
        disabled={tab.index === 0}
        onClick={() => dispatch({ type: "go", step: -1 })}
      >
        <ChevronLeftIcon />
      </ToolbarButton>
      <ToolbarButton
        label="Forward"
        disabled={tab.index === tab.history.length - 1}
        onClick={() => dispatch({ type: "go", step: 1 })}
      >
        <ChevronRightIcon />
      </ToolbarButton>
      <ToolbarButton
        label="Reload"
        onClick={() => dispatch({ type: "reload" })}
      >
        <ReloadIcon />
      </ToolbarButton>
      <AddressBar
        // A fresh input for every page, so an unfinished edit is dropped.
        key={`${tab.id}:${tab.index}`}
        address={getAddress(page)}
        onVisit={onVisit}
      />
      {page.kind === "external" && (
        <a
          href={page.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open in a real browser tab"
          title="Open in a real browser tab"
          className="flex size-8 items-center justify-center rounded-small transition-colors hover:bg-subtle"
        >
          <OpenOutsideIcon />
        </a>
      )}
    </div>
  );
}

type ToolbarButtonProps = {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
};

function ToolbarButton({ label, children, ...props }: ToolbarButtonProps) {
  return (
    <button
      {...props}
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-small transition-colors enabled:hover:bg-subtle disabled:text-ink-400"
    >
      {children}
    </button>
  );
}

type AddressBarProps = { address: string; onVisit: (input: string) => void };

function AddressBar({ address, onVisit }: AddressBarProps) {
  const [text, setText] = useState(address);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onVisit(text);
      }}
      className="field ml-1 flex h-9 flex-1 items-center gap-2 rounded-full bg-subtle px-4 text-ui"
    >
      <LockIcon size={14} />
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        onFocus={(event) => event.target.select()}
        aria-label="Address bar"
        autoComplete="off"
        spellCheck={false}
        className="min-w-0 flex-1 bg-transparent text-ink-900"
      />
    </form>
  );
}
