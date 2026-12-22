"use client";

import { useOsState } from "../os/OsProvider";
import { useNow } from "../os/useNow";
import { PROFILE } from "../profile";
import { AppIcon } from "../ui/AppIcon";
import { PowerIcon } from "../ui/icons";
import { Popover } from "../ui/Popover";
import { useLauncher, type LaunchItem } from "./useLauncher";

function getGreeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function StartMenu() {
  const { popover } = useOsState();
  return popover === "start" ? <StartPanel /> : null;
}

function StartPanel() {
  const { query } = useOsState();
  const { pinned, results, searching } = useLauncher(query);
  const now = useNow();

  return (
    <Popover id="start" label="Start menu" className="left-160 w-160 gap-6 p-8">
      <div>
        <div className="text-ui text-text-muted">
          {getGreeting(now.getHours())}
        </div>
        <div className="font-display text-name font-semibold">
          {PROFILE.name}
        </div>
      </div>

      {searching ? (
        <Results items={results} query={query} />
      ) : (
        <PinnedApps items={pinned} />
      )}

      <div className="flex items-center justify-between border-t border-glass-border pt-4 text-caption text-text-muted">
        <span>OZORA 1.0</span>
        <PowerIcon />
      </div>
    </Popover>
  );
}

function PinnedApps({ items }: { items: LaunchItem[] }) {
  return (
    <div className="grid grid-cols-4 gap-2.5">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={item.launch}
          className="pressable flex h-26 flex-col items-center justify-center gap-2.5 rounded-pill bg-sky-100/6 text-label font-medium"
        >
          <AppIcon src={item.icon} size={44} />
          {item.label}
        </button>
      ))}
    </div>
  );
}

function Results({ items, query }: { items: LaunchItem[]; query: string }) {
  return (
    <div className="flex flex-col gap-1" aria-live="polite">
      <h2 className="mb-1.5 text-ui font-semibold">Results</h2>
      {items.length === 0 && (
        <p className="py-2.5 text-ui text-text-muted">
          Nothing found for “{query.trim()}”.
        </p>
      )}
      {items.map((item) => (
        <LaunchRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function LaunchRow({ item }: { item: LaunchItem }) {
  return (
    <button
      onClick={item.launch}
      className="pressable flex items-center gap-3 rounded-button px-3 py-2.5 text-left first-of-type:bg-sky-100/6"
    >
      <AppIcon src={item.icon} size={36} />
      <span className="flex-1 text-ui font-medium">{item.label}</span>
    </button>
  );
}
