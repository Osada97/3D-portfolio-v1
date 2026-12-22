"use client";

import type { App } from "../os/apps";
import { useOsActions } from "../os/OsProvider";
import { AppIcon } from "../ui/AppIcon";

type Props = { app: App; open: boolean; focused: boolean };

export function AppButton({ app, open, focused }: Props) {
  const { tapApp } = useOsActions();

  return (
    <button
      aria-label={app.label}
      aria-pressed={focused}
      onClick={() => tapApp(app.id)}
      className={`pressable relative flex size-12 items-center justify-center rounded-button ${
        focused ? "bg-sky-100/12" : ""
      }`}
    >
      <AppIcon src={app.icon} size={34} />
      {open && (
        <span
          className={`absolute bottom-px left-1/2 h-0.75 -translate-x-1/2 rounded-full transition-[width] duration-200 ${
            focused ? "w-4.5 bg-sky-400" : "w-1.5 bg-ink-500"
          }`}
        />
      )}
    </button>
  );
}
