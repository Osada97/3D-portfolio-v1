import { readStored, writeStored } from "../storage";
import type { Weather } from "./types";

const KEY = "ozora:weather";
export const CACHE_MS = 30 * 60 * 1000;

type Entry = { savedAt: number; weather: Weather };

/** The last forecast, with how long it stays fresh (0 when it is too old). */
export function readCachedWeather() {
  const entry = readStored<Entry>(KEY);
  if (!entry) return null;

  const age = Date.now() - entry.savedAt;
  const freshFor = age >= 0 ? Math.max(CACHE_MS - age, 0) : 0;
  return { weather: entry.weather, freshFor };
}

export function cacheWeather(weather: Weather) {
  writeStored(KEY, { savedAt: Date.now(), weather } satisfies Entry);
}
