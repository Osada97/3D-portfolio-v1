"use client";

import type { MouseEvent } from "react";
import type { App } from "../os/apps";
import { DOCK_ICON_SIZE } from "../os/constants";
import { DOCK_BUTTON_ATTRIBUTE } from "../os/dockPosition";
import { AppIcon } from "../ui/AppIcon";

type Props = {
  app: App;
  open: boolean;
  minimised?: boolean;
  focused: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
};

export function AppButton({
  app,
  open,
  minimised = false,
  focused,
  onClick,
}: Props) {
  return (
    <button
      {...{ [DOCK_BUTTON_ATTRIBUTE]: app.id }}
      aria-label={app.label}
      aria-pressed={focused}
      onClick={onClick}
      className={`pressable relative flex size-12 items-center justify-center rounded-button ${
        focused ? "bg-sky-100/12" : ""
      }`}
    >
      {/* The icon gives a small bounce as the window lands in it. */}
      <span className={minimised ? "animate-dock-land" : ""}>
        <AppIcon src={app.icon} size={DOCK_ICON_SIZE} />
      </span>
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
