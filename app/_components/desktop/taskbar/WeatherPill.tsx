"use client";

import { SYSTEM_ICONS } from "../os/apps";
import { useOsActions, useOsState } from "../os/OsProvider";
import { useWeather } from "../os/weather/WeatherProvider";
import { AppIcon } from "../ui/AppIcon";
import { popoverTrigger } from "../ui/Popover";

export function WeatherPill() {
  const { popover } = useOsState();
  const { togglePopover } = useOsActions();
  const { status, weather, formatTemperature } = useWeather();

  const temperature = weather ? formatTemperature(weather.temperature) : "–";
  const description =
    weather?.description ?? (status === "loading" ? "Loading…" : "Unavailable");

  return (
    <button
      {...popoverTrigger("weather")}
      aria-label={`Weather: ${temperature} ${description}`}
      aria-expanded={popover === "weather"}
      onClick={() => togglePopover("weather")}
      className="glass pressable flex h-14 min-w-40 items-center gap-2.5 rounded-pill pr-4.5 pl-3.5 text-left"
    >
      <AppIcon src={SYSTEM_ICONS.weather} size={32} />
      <span className="text-label">
        <span className="block font-semibold">{temperature}</span>
        <span className="block text-text-muted">{description}</span>
      </span>
    </button>
  );
}
