"use client";

import { APPS, SYSTEM_ICONS } from "../os/apps";
import { useOsActions } from "../os/OsProvider";

/** Something the Start menu can open. */
export type LaunchItem = {
  id: string;
  label: string;
  icon: string;
  launch: () => void;
};

function matches(item: LaunchItem, query: string) {
  return item.label.toLowerCase().includes(query);
}

/** Everything the Start menu shows, and what the search box finds. */
export function useLauncher(query: string) {
  const { openApp, togglePopover } = useOsActions();

  const pinned: LaunchItem[] = [
    ...APPS.map(({ id, label, icon }) => ({
      id,
      label,
      icon,
      launch: () => openApp(id),
    })),
    {
      id: "weather",
      label: "Weather",
      icon: SYSTEM_ICONS.weather,
      launch: () => togglePopover("weather"),
    },
  ];

  const text = query.trim().toLowerCase();
  const results = text ? pinned.filter((item) => matches(item, text)) : [];

  return { pinned, results, searching: text !== "" };
}
