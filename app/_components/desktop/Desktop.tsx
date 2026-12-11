import { APPS } from "./app";
import { Clock } from "./Clock";
import { DesktopIcon } from "./DesktopIcon";
import { Taskbar } from "./Taskbar";

export const Desktop = () => {
  return (
    <div className="relative h-270 w-[1920px] overflow-hidden bg-linear-to-br from-sky-700 via-indigo-800 to-slate-900 text-white select-none">
      <div className="absolute inset-0 bg-linear-to-b from-[#03045e]/30 to-[#03045e]/70" />

      <div className="absolute top-6 left-6 flex flex-col gap-2">
        {APPS.map((app) => (
          <DesktopIcon
            key={app.id}
            label={app.label}
            icon={app.icon}
            onOpen={() => console.log("Open", app.id)}
          />
        ))}
      </div>

      <div className="absolute top-16 right-20">
        <Clock big />
      </div>
      <Taskbar />
    </div>
  );
};
