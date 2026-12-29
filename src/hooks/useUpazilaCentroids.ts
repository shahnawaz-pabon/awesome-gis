import { useMemo } from "react";
import { districtName, divisionName } from "@/lib/admin";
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
        const division = divisionName(f.properties);
        const district = districtName(f.properties);
        return {
          id: `upazila-${i}`,
          kind: "upazila" as const,
          name: f.properties.NAME_4,
          subtitle: `${district}, ${division}`,
          division,
          district,
          position: featureCenter(f),
        };
      }) ?? [],
    [upazilas]
  );
}
