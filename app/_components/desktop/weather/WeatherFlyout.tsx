"use client";

import { SYSTEM_ICONS } from "../os/apps";
import { useOsState } from "../os/OsProvider";
import type { Unit, Weather } from "../os/weather/types";
import { useWeather } from "../os/weather/WeatherProvider";
import { AppIcon } from "../ui/AppIcon";
import { Popover } from "../ui/Popover";

const BAR = { min: 10, max: 40 };

export function WeatherFlyout() {
  const { popover } = useOsState();
  return popover === "weather" ? <WeatherPanel /> : null;
}

function WeatherPanel() {
  const { status, weather, retry } = useWeather();

  return (
    <Popover id="weather" label="Weather" className="left-5 w-105 gap-5.5 p-7">
      <div className="flex items-center justify-between">
        <span className="text-label text-text-muted">
          {weather?.place ?? "Weather"}
        </span>
        <UnitToggle />
      </div>

      {status === "error" && (
        <div className="flex items-center justify-between gap-3 text-ui">
          <p>
            {weather
              ? "Could not update. This is the last forecast."
              : "The weather could not be loaded."}
          </p>
          <button
            onClick={retry}
            className="pressable shrink-0 rounded-button bg-sky-100/12 px-3.5 py-2 font-semibold"
          >
            Try again
          </button>
        </div>
      )}

      {weather && <Forecast weather={weather} />}
      {status === "loading" && <LoadingForecast />}
    </Popover>
  );
}

function UnitToggle() {
  const { unit, setUnit } = useWeather();
  const units: { id: Unit; name: string }[] = [
    { id: "C", name: "Celsius" },
    { id: "F", name: "Fahrenheit" },
  ];

  return (
    <div
      role="group"
      aria-label="Temperature unit"
      className="flex rounded-button bg-sky-100/6 p-0.5 text-caption font-semibold"
    >
      {units.map(({ id, name }) => (
        <button
          key={id}
          aria-label={`°${id} ${name}`}
          aria-pressed={unit === id}
          onClick={() => setUnit(id)}
          className={`rounded-button px-2.5 py-1 transition-colors ${
            unit === id ? "bg-sky-100/15" : "text-text-muted"
          }`}
        >
          °{id}
        </button>
      ))}
    </div>
  );
}

function Forecast({ weather }: { weather: Weather }) {
  const { formatTemperature } = useWeather();
  const temperatures = weather.hourly.map((hour) => hour.temperature);
  const coldest = Math.min(...temperatures);
  const range = Math.max(...temperatures) - coldest || 1;
  const barHeight = (temperature: number) =>
    BAR.min + ((temperature - coldest) / range) * (BAR.max - BAR.min);

  return (
    <>
      <div className="flex items-center gap-4.5">
        <AppIcon src={SYSTEM_ICONS.weather} size={64} />
        <span className="font-display text-temperature font-medium">
          {formatTemperature(weather.temperature)}
        </span>
        <div className="text-copy">
          {weather.description}
          <div className="text-label text-text-muted">
            Feels like {formatTemperature(weather.feelsLike)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1.5 rounded-pill bg-sky-100/6 px-2 py-3.5">
        {weather.hourly.map((hour) => (
          <div
            key={hour.label}
            className="flex flex-col items-center gap-2 text-caption"
          >
            <span className="text-text-muted">{hour.label}</span>
            <span className="flex h-10 items-end">
              <span
                style={{ height: barHeight(hour.temperature) }}
                className="w-2 rounded-full bg-sky-400"
              />
            </span>
            <span className="text-ui font-semibold">
              {formatTemperature(hour.temperature)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col">
        {weather.daily.map((day) => (
          <div key={day.label} className="flex h-8.5 items-center text-ui">
            <span className="w-24 font-medium">{day.label}</span>
            <span className="flex-1 text-text-muted">{day.description}</span>
            <span className="w-13 text-right font-semibold">
              {formatTemperature(day.high)}
            </span>
            <span className="w-13 text-right text-text-muted">
              {formatTemperature(day.low)}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

/** Grey blocks the same size as the forecast, so nothing jumps. */
function LoadingForecast() {
  return (
    <div role="status" className="flex animate-fade flex-col gap-5.5">
      <span className="sr-only">Loading the weather</span>
      <div className="h-16 rounded-pill bg-sky-100/6" />
      <div className="h-29.5 rounded-pill bg-sky-100/6" />
      <div className="h-42.5 rounded-pill bg-sky-100/6" />
    </div>
  );
}
