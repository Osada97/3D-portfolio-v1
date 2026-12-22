"use client";

import { TaskbarClock } from "../Clock";
import { APPS, SYSTEM_ICONS } from "../os/apps";
import { useOsActions, useOsState } from "../os/OsProvider";
import { getFocusedApp } from "../os/osReducer";
import { AppIcon } from "../ui/AppIcon";
import { BatteryIcon, VolumeIcon, WifiIcon } from "../ui/icons";
import { popoverTrigger } from "../ui/Popover";
import { AppButton } from "./AppButton";
import { SearchBox } from "./SearchBox";

//TODO: Automate the weather icon and temperature based on the user's location and current weather conditions.

/** Three floating pills: weather, the dock, and the clock. */
export function Taskbar() {
  return (
    <div className="pointer-events-none absolute inset-x-5 bottom-4 z-20 flex h-16 items-center justify-between *:pointer-events-auto">
      <div className="glass flex h-14 items-center gap-2.5 rounded-pill pr-4.5 pl-3.5">
        <AppIcon src={SYSTEM_ICONS.weather} size={32} />
        <div className="text-label">
          <div className="font-semibold">24°</div>
          <div className="text-text-muted">Mostly cloudy</div>
        </div>
      </div>
      <Dock />
      <StatusPill />
    </div>
  );
}

function Dock() {
  const state = useOsState();
  const { togglePopover } = useOsActions();
  const focused = getFocusedApp(state);

  return (
    <nav
      aria-label="Taskbar"
      className="glass absolute left-1/2 flex h-16 -translate-x-1/2 items-center gap-1.5 rounded-pill px-2.5 shadow-dock"
    >
      <button
        {...popoverTrigger("start")}
        aria-label="Start"
        aria-expanded={state.popover === "start"}
        onClick={() => togglePopover("start")}
        className="pressable flex size-12 items-center justify-center rounded-button"
      >
        <AppIcon src={SYSTEM_ICONS.ozora} size={36} />
      </button>
      <SearchBox />
      <div className="mx-1 h-7 w-px bg-glass-border" />
      {APPS.map((app) => (
        <AppButton
          key={app.id}
          app={app}
          open={state.windows[app.id].open}
          focused={focused === app.id}
        />
      ))}
    </nav>
  );
}

function StatusPill() {
  return (
    <div className="glass flex h-14 items-center gap-4 rounded-pill px-4.5 text-sky-100">
      <WifiIcon size={16} />
      <VolumeIcon size={16} />
      <BatteryIcon />
      <TaskbarClock />
    </div>
  );
}
