export type Place = { name: string; latitude: number; longitude: number };

/** A forecast. Temperatures are always stored in °C and converted to show. */
export type Weather = {
  place: string;
  temperature: number;
  feelsLike: number;
  description: string;
  hourly: { label: string; temperature: number }[];
  daily: { label: string; description: string; high: number; low: number }[];
};

export type Unit = "C" | "F";
