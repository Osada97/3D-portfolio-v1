"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { getApp } from "../../os/apps";
import { useOsActions } from "../../os/OsProvider";
import { PROFILE } from "../../profile";
import { AppIcon } from "../../ui/AppIcon";
import { SearchIcon } from "../../ui/icons";
import { createExternalPage } from "./address";
import { useCirrusTabs } from "./CirrusTabsProvider";

type Props = { onVisit: (input: string) => void };

export function NewTabPage({ onVisit }: Props) {
  const { openApp } = useOsActions();
  const { dispatch } = useCirrusTabs();

  const openTab = (url: string, title: string) =>
    dispatch({ type: "add", page: createExternalPage(url, title) });

  return (
    <div className="flex min-h-full animate-fade flex-col items-center gap-8 px-6 pt-30 pb-6">
      <div className="flex items-center gap-4">
        <AppIcon src={getApp("cirrus").icon} size={64} />
        <span className="font-display text-brand font-semibold text-sky-900">
          Cirrus
        </span>
      </div>

      <SearchForm onVisit={onVisit} />

      <div className="flex flex-wrap justify-center gap-4">
        <QuickLink
          label="Oread"
          onClick={(event) => openApp("oread", { from: event.currentTarget })}
        >
          <AppIcon src={getApp("oread").icon} size={40} />
        </QuickLink>
        <QuickLink
          label="Google"
          onClick={() => openTab("https://www.google.com", "Google")}
        >
          <Badge className="bg-sky-800">G</Badge>
        </QuickLink>
        <QuickLink
          label="GitHub"
          onClick={() => openTab(PROFILE.links.github, "GitHub")}
        >
          <Badge className="bg-ink-900">GH</Badge>
        </QuickLink>
        <QuickLink
          label="LinkedIn"
          onClick={() => openTab(PROFILE.links.linkedin, "LinkedIn")}
        >
          <Badge className="bg-sky-700">in</Badge>
        </QuickLink>
      </div>
    </div>
  );
}

function SearchForm({ onVisit }: Props) {
  const [text, setText] = useState("");

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onVisit(text);
      }}
      className="field flex h-14 w-full max-w-160 items-center gap-3 rounded-full border border-ink-300 bg-window px-5.5 text-copy text-ink-600 shadow-card"
    >
      <SearchIcon />
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Search the web"
        aria-label="Search the web"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-ink-900 placeholder:text-ink-600"
      />
    </form>
  );
}

type QuickLinkProps = {
  label: string;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
};

function QuickLink({ label, onClick, children }: QuickLinkProps) {
  return (
    <button
      onClick={onClick}
      className="flex h-28 w-30 flex-col items-center justify-center gap-2.5 rounded-pill border border-ink-200 bg-window text-label font-medium transition-colors hover:bg-ink-100"
    >
      {children}
      {label}
    </button>
  );
}

function Badge({
  className,
  children,
}: {
  className: string;
  children: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-10 items-center justify-center rounded-button text-lead font-bold text-window ${className}`}
    >
      {children}
    </span>
  );
}
