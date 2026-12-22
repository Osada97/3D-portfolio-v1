"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { readStored, writeStored } from "../storage";
import { fetchWeather } from "./fetchWeather";
import { FALLBACK_PLACE, locateVisitor } from "./location";
import type { Unit, Weather } from "./types";
import { CACHE_MS, cacheWeather, readCachedWeather } from "./weatherCache";

const UNIT_KEY = "ozora:temperature-unit";
/** How long to wait for the location prompt before using the fallback. */
const PROMPT_MS = 6_000;

type WeatherState =
  | { status: "loading"; weather: null }
  | { status: "ready"; weather: Weather }
  /** Keeps the last known forecast, if there is one. */
  | { status: "error"; weather: Weather | null };

type WeatherContextValue = WeatherState & {
  unit: Unit;
  setUnit: (unit: Unit) => void;
  formatTemperature: (celsius: number) => string;
  retry: () => void;
};

const WeatherContext = createContext<WeatherContextValue | null>(null);

function getInitialState(): WeatherState {
  const cached = readCachedWeather();
  return cached && cached.freshFor > 0
    ? { status: "ready", weather: cached.weather }
    : { status: "loading", weather: null };
}

const wait = (ms: number) =>
  new Promise<null>((resolve) => setTimeout(() => resolve(null), ms));

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(getInitialState);
  const [attempt, setAttempt] = useState(0);
  const [unit, setUnitState] = useState<Unit>(() =>
    readStored<Unit>(UNIT_KEY) === "F" ? "F" : "C",
  );

  useEffect(() => {
    let cancelled = false;

    const load = async (place = FALLBACK_PLACE) => {
      try {
        const weather = await fetchWeather(place);
        if (cancelled) return;
        cacheWeather(weather);
        setState({ status: "ready", weather });
      } catch {
        if (cancelled) return;
        const weather = readCachedWeather()?.weather ?? null;
        setState({ status: "error", weather });
      }
    };

    const refresh = async () => {
      const visitor = locateVisitor();
      const inTime = await Promise.race([visitor, wait(PROMPT_MS)]);
      if (cancelled) return;
      await load(inTime ?? undefined);

      // The visitor may answer the location prompt after the fallback loaded.
      if (inTime) return;
      const late = await visitor;
      if (late && !cancelled) await load(late);
    };

    // Use the cache while it is fresh, then refresh every 30 minutes.
    let timer: ReturnType<typeof setTimeout>;
    const schedule = (delay: number) => {
      timer = setTimeout(() => {
        refresh();
        schedule(CACHE_MS);
      }, delay);
    };
    schedule(readCachedWeather()?.freshFor ?? 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [attempt]);

  const setUnit = useCallback((next: Unit) => {
    setUnitState(next);
    writeStored(UNIT_KEY, next);
  }, []);

  const retry = useCallback(() => {
    setState({ status: "loading", weather: null });
    setAttempt((count) => count + 1);
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      unit,
      setUnit,
      retry,
      formatTemperature: (celsius: number) =>
        `${Math.round(unit === "F" ? (celsius * 9) / 5 + 32 : celsius)}°`,
    }),
    [state, unit, setUnit, retry],
  );

  return <WeatherContext value={value}>{children}</WeatherContext>;
}

export function useWeather() {
  const value = useContext(WeatherContext);
  if (!value)
    throw new Error("useWeather must be used inside <WeatherProvider>");
  return value;
}
