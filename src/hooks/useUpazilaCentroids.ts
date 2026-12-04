import { useMemo } from "react";
import { divisionAliases } from "@/data/datasets";
import { featureCenter } from "@/lib/geo";
import { useDataStore } from "@/store/dataStore";
import type { Poi } from "@/types/geo";

export interface UpazilaPoi extends Poi {
  division: string;
  district: string;
}

/** Upazila centroids as lightweight points, so spatial queries don't touch polygons. */
export function useUpazilaCentroids(): UpazilaPoi[] {
  const upazilas = useDataStore((s) => s.upazilas);
  return useMemo(
    () =>
      upazilas?.features.map((f, i) => {
        const division = divisionAliases[f.properties.NAME_1] ?? f.properties.NAME_1;
        return {
          id: `upazila-${i}`,
          kind: "upazila" as const,
          name: f.properties.NAME_4,
          subtitle: `${f.properties.NAME_2}, ${division}`,
          division,
          district: f.properties.NAME_2,
          position: featureCenter(f),
        };
      }) ?? [],
    [upazilas]
  );
}
