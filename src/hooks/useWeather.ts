import { useEffect, useState } from "react";
import { fetchWeather, type Weather } from "@/lib/weather";
import type { LatLngTuple } from "@/types/geo";

/** Current weather at a point: undefined while loading, null when unavailable. */
export function useWeather([lat, lng]: LatLngTuple): Weather | null | undefined {
  const key = `${lat},${lng}`;
  const [result, setResult] = useState<{ key: string; weather: Weather | null }>();

  useEffect(() => {
    const controller = new AbortController();
    fetchWeather([lat, lng], controller.signal)
      .then((weather) => setResult({ key, weather }))
      .catch(() => !controller.signal.aborted && setResult({ key, weather: null }));
    return () => controller.abort();
  }, [lat, lng, key]);

  return result?.key === key ? result.weather : undefined;
}
