import { useDeferredValue, useMemo } from "react";
import { allPois } from "@/data/datasets";
import { useUpazilaCentroids } from "@/hooks/useUpazilaCentroids";
import type { Poi, PoiKind } from "@/types/geo";

export type SearchFilter = "all" | PoiKind;

const normalise = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** Accent-insensitive search across every point dataset, prefix matches first. */
export function useSearch(query: string, filter: SearchFilter, limit = 60) {
  const upazilas = useUpazilaCentroids();
  const deferred = useDeferredValue(query);

  return useMemo(() => {
    const pool: Poi[] = [...allPois, ...upazilas].filter((p) => filter === "all" || p.kind === filter);
    const q = normalise(deferred.trim());
    if (!q) return { results: pool.filter((p) => p.kind !== "upazila").slice(0, limit), total: pool.length };

    const scored = pool
      .map((poi) => {
        const name = normalise(poi.name);
        const sub = normalise(poi.subtitle ?? "");
        const score = name.startsWith(q) ? 0 : name.includes(q) ? 1 : sub.includes(q) ? 2 : -1;
        return { poi, score };
      })
      .filter((r) => r.score >= 0)
      .sort((a, b) => a.score - b.score || a.poi.name.localeCompare(b.poi.name));
    return { results: scored.slice(0, limit).map((r) => r.poi), total: scored.length };
  }, [deferred, filter, upazilas, limit]);
}
