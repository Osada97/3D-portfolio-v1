import type { Place, Weather } from "./types";
import { describeWeather } from "./weatherCodes";

const ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const TIMEOUT_MS = 10_000;

/** The parts of the Open-Meteo response that are used here. */
type Forecast = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
  };
  hourly: { temperature_2m: number[] };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

function getDayLabel(date: string, index: number) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  // Midday, so the visitor's timezone cannot push it to another day.
  return new Date(`${date}T12:00`).toLocaleDateString([], { weekday: "long" });
}

export async function fetchWeather(place: Place): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: "temperature_2m,apparent_temperature,weather_code",
    hourly: "temperature_2m",
    forecast_hours: "6",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    forecast_days: "5",
    timezone: "auto",
  });

  const response = await fetch(`${ENDPOINT}?${params}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Open-Meteo replied ${response.status}`);

  const { current, hourly, daily } = (await response.json()) as Forecast;

  return {
    place: place.name,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    description: describeWeather(current.weather_code),
    hourly: hourly.temperature_2m.map((temperature, index) => ({
      label: index === 0 ? "Now" : `+${index}h`,
      temperature,
    })),
    daily: daily.time.map((date, index) => ({
      label: getDayLabel(date, index),
      description: describeWeather(daily.weather_code[index]),
      high: daily.temperature_2m_max[index],
      low: daily.temperature_2m_min[index],
    })),
  };
}
