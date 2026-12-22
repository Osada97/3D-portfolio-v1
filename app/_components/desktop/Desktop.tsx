"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CirrusTabsProvider } from "./apps/cirrus/CirrusTabsProvider";
import { BootScreen } from "./BootScreen";
import { ClockWidget } from "./Clock";
import { DesktopIcon } from "./DesktopIcon";
import { APPS, SITE_APPS } from "./os/apps";
import { useDeskSize } from "./os/deskSize";
import { DESKTOP_ROOT_ATTRIBUTE } from "./os/desktopScale";
import { useOsActions, useOsState } from "./os/OsProvider";
import { WeatherProvider } from "./os/weather/WeatherProvider";
import { StartMenu } from "./start/StartMenu";
import { Taskbar } from "./taskbar/Taskbar";
import { WeatherFlyout } from "./weather/WeatherFlyout";
import { WindowLayer } from "./window/WindowLayer";

export const Desktop = () => {
  return (
    <WeatherProvider>
      <Screen />
    </WeatherProvider>
  );
};

function Screen() {
  const desk = useDeskSize();
  const { focusedFullscreen } = useOsState();
  const { fitWindows } = useOsActions();

  useEffect(() => fitWindows(desk), [fitWindows, desk]);

  return (
    <div
      // Focus mode covers the desktop, so the Tab key must skip it.
      inert={focusedFullscreen !== null}
      {...{ [DESKTOP_ROOT_ATTRIBUTE]: "" }}
      style={desk}
      className="wallpaper relative overflow-clip font-sans text-text select-none"
    >
      <DesktopIcons />
      <div className="absolute top-18 right-24">
        <ClockWidget />
      </div>
      <CirrusTabsProvider>
        <WindowLayer />
      </CirrusTabsProvider>
      <StartMenu />
      <WeatherFlyout />
      <Taskbar />
      <BootScreen />
    </div>
  );
}

function DesktopIcons() {
  const { openApp } = useOsActions();
  const router = useRouter();

  // Load the sites early, so they open without waiting.
  useEffect(
    () => SITE_APPS.forEach(({ route }) => router.prefetch(route)),
    [router],
  );

  return (
    <div className="absolute top-7 left-7 flex flex-col gap-3">
      {APPS.map((app) => (
        <DesktopIcon
          key={app.id}
          label={app.label}
          icon={app.icon}
          onOpen={(from) => openApp(app.id, { from })}
        />
      ))}
    </div>
  );
}
