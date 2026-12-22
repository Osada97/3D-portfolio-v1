import { ClockWidget } from "./Clock";
import { DesktopIcon } from "./DesktopIcon";
import { APPS } from "./os/apps";
import { Taskbar } from "./Taskbar";

export const Desktop = () => {
  return (
    <div className="wallpaper relative h-270 w-480 overflow-hidden font-sans text-text select-none">
      <div className="absolute top-7 left-7 flex flex-col gap-3">
        {APPS.map((app) => (
          <DesktopIcon
            key={app.id}
            label={app.label}
            icon={app.icon}
            onOpen={() => console.log("Open", app.id)}
          />
        ))}
      </div>

      <div className="absolute top-18 right-24">
        <ClockWidget />
      </div>
      <Taskbar />
    </div>
  );
};
