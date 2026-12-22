import { TaskbarClock } from "./Clock";
import { APPS, SYSTEM_ICONS } from "./os/apps";
import { AppIcon } from "./ui/AppIcon";

//TODO: Automate the weather icon and temperature based on the user's location and current weather conditions.

export function Taskbar() {
  return (
    <div className="absolute inset-x-5 bottom-4 flex h-16 items-center justify-between">
      <div className="glass flex h-14 items-center gap-2.5 rounded-pill pr-4.5 pl-3.5">
        <AppIcon src={SYSTEM_ICONS.weather} size={32} />
        <div className="text-label">
          <div className="font-semibold">24°</div>
          <div className="text-text-muted">Mostly cloudy</div>
        </div>
      </div>

      <div className="glass absolute left-1/2 flex h-16 -translate-x-1/2 items-center gap-1.5 rounded-pill px-2.5 shadow-dock">
        <button
          aria-label="Start"
          className="pressable flex size-12 items-center justify-center rounded-button"
        >
          <AppIcon src={SYSTEM_ICONS.ozora} size={36} />
        </button>
        {APPS.map((app) => (
          <button
            key={app.id}
            aria-label={app.label}
            className="pressable flex size-12 items-center justify-center rounded-button"
          >
            <AppIcon src={app.icon} size={34} />
          </button>
        ))}
      </div>

      <div className="glass flex h-14 items-center rounded-pill px-4.5">
        <TaskbarClock />
      </div>
    </div>
  );
}
