import type { LatLngTuple } from "@/types/geo";

export type WeatherKind = "sun" | "moon" | "partly" | "cloud" | "fog" | "rain" | "storm";

export interface Weather {
  kind: WeatherKind;
  label: string;
  temperature: number;
  humidity: number;
  windKmh: number;
}

/** Maps a WMO weather code to an icon and label. */
export function describeWeather(code: number, isDay: boolean): { kind: WeatherKind; label: string } {
  if (code <= 1) return { kind: isDay ? "sun" : "moon", label: "Clear" };
  if (code === 2) return { kind: isDay ? "partly" : "cloud", label: "Partly cloudy" };
  if (code === 3) return { kind: "cloud", label: "Overcast" };
  if (code === 45 || code === 48) return { kind: "fog", label: "Fog" };
  if (code >= 95) return { kind: "storm", label: "Thunderstorm" };
  if (code >= 51 && code <= 57) return { kind: "rain", label: "Drizzle" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { kind: "cloud", label: "Snow" };
  if (code >= 80) return { kind: "rain", label: "Showers" };
  return { kind: "rain", label: "Rain" };
}

const CACHE_MS = 10 * 60_000;
const cache = new Map<string, { at: number; weather: Weather }>();

/** Current conditions from Open-Meteo (keyless, CC BY 4.0), cached for ten minutes. */
export async function fetchWeather([lat, lng]: LatLngTuple, signal?: AbortSignal): Promise<Weather> {
  const key = `${lat.toFixed(2)},${lng.toFixed(2)}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.weather;

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(2)}&longitude=${lng.toFixed(2)}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day`,
    { signal }
  );
  if (!res.ok) throw new Error(`Weather request failed: ${res.status}`);
  const { current } = await res.json();
  const weather: Weather = {
    ...describeWeather(current.weather_code, current.is_day === 1),
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    windKmh: current.wind_speed_10m,
  };
  cache.set(key, { at: Date.now(), weather });
  return weather;
}
