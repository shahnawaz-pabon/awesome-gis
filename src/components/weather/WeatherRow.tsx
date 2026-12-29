import { Droplets, Wind } from "lucide-react";
import { LottieAnimation } from "@/components/ui/LottieAnimation";
import { useWeather } from "@/hooks/useWeather";
import type { LatLngTuple } from "@/types/geo";

/** Live conditions at a place. Keeps its height while loading so popups don't jump. */
export function WeatherRow({ position }: { position: LatLngTuple }) {
  const weather = useWeather(position);
  return (
    <div className="flex h-14 items-center gap-2.5 rounded-xl bg-surface-2 pr-3 pl-1.5 text-xs">
      {weather ? (
        <>
          <LottieAnimation name={`weather-${weather.kind}`} className="size-12 shrink-0" />
          <span className="text-lg font-bold tabular-nums">{Math.round(weather.temperature)}°C</span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate font-medium">{weather.label}</span>
            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="text-[10px] !text-muted hover:underline">
              Open-Meteo
            </a>
          </span>
          <span className="space-y-0.5 text-[11px] text-muted">
            <span className="flex items-center gap-1" title="Humidity">
              <Droplets size={11} /> {weather.humidity}%
            </span>
            <span className="flex items-center gap-1" title="Wind">
              <Wind size={11} /> {Math.round(weather.windKmh)} km/h
            </span>
          </span>
        </>
      ) : (
        <span className="pl-2 text-muted">{weather === null ? "Weather isn't available right now." : "Checking the weather…"}</span>
      )}
    </div>
  );
}
