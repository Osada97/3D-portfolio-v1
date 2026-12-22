import type { Place } from "./types";

export const FALLBACK_PLACE: Place = {
  name: "Colombo, Sri Lanka",
  latitude: 6.93,
  longitude: 79.85,
};

/** Two decimals is about 1km: enough for weather, and kinder to privacy. */
const round = (degrees: number) => Math.round(degrees * 100) / 100;

/** The visitor's location, or null if it is denied or unavailable. */
export function locateVisitor(): Promise<Place | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);

    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({
          name: "Your location",
          latitude: round(coords.latitude),
          longitude: round(coords.longitude),
        }),
      () => resolve(null),
      { timeout: 10_000, maximumAge: 30 * 60 * 1000 },
    );
  });
}
