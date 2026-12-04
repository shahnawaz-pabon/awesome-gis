import { useMemo } from "react";
import { cities, divisions, places } from "@/data/datasets";
import { useMapStore } from "@/store/mapStore";
import type { Poi } from "@/types/geo";

const countIn = (pois: Poi[], contains: (p: Poi) => boolean) => pois.filter(contains).length;

/** Live counts of what is currently visible in the map viewport. */
export function useViewportStats() {
  const bounds = useMapStore((s) => s.bounds);
  return useMemo(() => {
    if (!bounds) return { places: 0, cities: 0, divisions: 0, population: 0 };
    const inView = (p: Poi) => bounds.contains(p.position);
    return {
      places: countIn(places, inView),
      cities: countIn(cities, inView),
      divisions: countIn(divisions, inView),
      population: cities.filter(inView).reduce((sum, c) => sum + c.population, 0),
    };
  }, [bounds]);
}
