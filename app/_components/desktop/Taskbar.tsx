import Image from "next/image";
import { APPS } from "./app";
import { Clock } from "./Clock";

const glass = "rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl";

//TODO: Automate the weather icon and temperature based on the user's location and current weather conditions.

export function Taskbar() {
  return (
    <div className="absolute inset-x-6 bottom-4 flex items-center justify-between text-white">
      <div className={`${glass} flex h-14 w-64 items-center gap-3 px-4`}>
        <Image src="/desktop/icons/weather.png" alt="" width={32} height={32} />
        <div className="text-sm leading-tight">
          <div className="font-semibold">24°C</div>
          <div className="text-white/70">Mostly cloudy</div>
        </div>
      </div>

      <div className={`${glass} flex h-14 items-center gap-2 px-2`}>
        <button>
          <Image
            src="/desktop/icons/ozora.png"
            alt="Start"
            width={36}
            height={36}
          />
        </button>
        <div className="flex h-10 w-64 items-center roundded-xl bg-white/10 px-4 text-sm text-white/60">
          Search
        </div>

        {APPS.map((app) => (
          <button key={app.id} className="roundded-xl p-1.5 hover:bg-white/10">
            <Image src={app.icon} alt={app.label} width={36} height={36} />
          </button>
        ))}
      </div>

      <div className={`${glass} flex h-14 w-64 items-center justify-end px-5`}>
        <Clock />
      </div>
    </div>
  );
}
