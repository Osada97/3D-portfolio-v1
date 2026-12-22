"use client";

import { APP_COMPONENTS } from "../apps";
import { useFocusModeKeys } from "../focus/useFocusModeKeys";
import { APPS } from "../os/apps";
import { useOsState } from "../os/OsProvider";
import { Window } from "./Window";

/** Draws every open window. Its own stacking context keeps them in the back. */
export function WindowLayer() {
  const { windows, order, focusedFullscreen } = useOsState();
  useFocusModeKeys();

  return (
    <div className="absolute inset-0 isolate pointer-events-none *:pointer-events-auto">
      {APPS.filter((app) => windows[app.id].open).map((app) => {
        const AppComponent = APP_COMPONENTS[app.id];
        return (
          <Window
            key={app.id}
            app={app}
            state={windows[app.id]}
            layer={order.indexOf(app.id)}
            inFocusMode={focusedFullscreen === app.id}
          >
            <AppComponent route={windows[app.id].route} />
          </Window>
        );
      })}
    </div>
  );
}
