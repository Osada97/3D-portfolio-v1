"use client";

import { formatTime, useNow } from "./os/useNow";
import { useWeather } from "./os/weather/WeatherProvider";

/** The large clock on the wallpaper. */
export function ClockWidget() {
  const now = useNow();
  const { weather, formatTemperature } = useWeather();
  const time = formatTime(now).replace(/\s?[AP]M/i, "");
  const date = now.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-1.5 text-right animate-fade">
      <div className="font-display text-clock font-medium">{time}</div>
      <div className="text-date font-medium text-sky-100">{date}</div>
      {weather && (
        <div className="animate-fade text-copy text-text-muted">
          {formatTemperature(weather.temperature)} · {weather.description}
        </div>
      )}
    </div>
  );
}

/** The small clock in the taskbar. */
export function TaskbarClock() {
  const now = useNow();

  return (
    <div className="text-right text-label text-text tabular-nums">
      <div className="font-semibold">{formatTime(now)}</div>
      <div className="text-text-muted">{now.toLocaleDateString()}</div>
    </div>
  );
}
