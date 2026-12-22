"use client";

import { ClockWidget } from "./Clock";
import { DesktopIcon } from "./DesktopIcon";
import { APPS } from "./os/apps";
import { DESKTOP_ROOT_ATTRIBUTE } from "./os/desktopScale";
import { OsProvider, useOsActions } from "./os/OsProvider";
import { StartMenu } from "./start/StartMenu";
import { Taskbar } from "./taskbar/Taskbar";
import { WindowLayer } from "./window/WindowLayer";

export const Desktop = () => {
  return (
    <OsProvider>
      <div
        {...{ [DESKTOP_ROOT_ATTRIBUTE]: "" }}
        className="wallpaper relative h-270 w-480 overflow-clip font-sans text-text select-none"
      >
        <DesktopIcons />
        <div className="absolute top-18 right-24">
          <ClockWidget />
        </div>
        <WindowLayer />
        <StartMenu />
        <Taskbar />
      </div>
    </OsProvider>
  );
};

function DesktopIcons() {
  const { openApp } = useOsActions();

  return (
    <div className="absolute top-7 left-7 flex flex-col gap-3">
      {APPS.map((app) => (
        <DesktopIcon
          key={app.id}
          label={app.label}
          icon={app.icon}
          onOpen={() => openApp(app.id)}
        />
      ))}
    </div>
  );
}
