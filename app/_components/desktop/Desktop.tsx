"use client";

import { CirrusTabsProvider } from "./apps/cirrus/CirrusTabsProvider";
import { PostsContext } from "./apps/oread/PostsContext";
import type { Post } from "./apps/oread/types";
import { BootScreen } from "./BootScreen";
import { ClockWidget } from "./Clock";
import { DesktopIcon } from "./DesktopIcon";
import { APPS } from "./os/apps";
import { useDeskSize } from "./os/deskSize";
import { DESKTOP_ROOT_ATTRIBUTE } from "./os/desktopScale";
import { OsProvider, useOsActions, useOsState } from "./os/OsProvider";
import { WeatherProvider } from "./os/weather/WeatherProvider";
import { StartMenu } from "./start/StartMenu";
import { Taskbar } from "./taskbar/Taskbar";
import { WeatherFlyout } from "./weather/WeatherFlyout";
import { WindowLayer } from "./window/WindowLayer";

export const Desktop = ({ posts }: { posts: Post[] }) => {
  return (
    <PostsContext value={posts}>
      <OsProvider>
        <WeatherProvider>
          <Screen />
        </WeatherProvider>
      </OsProvider>
    </PostsContext>
  );
};

function Screen() {
  const desk = useDeskSize();
  const { focusedFullscreen } = useOsState();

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
