import { useMemo } from "react";
import { allPois } from "@/data/datasets";
import { poisWithinRadius } from "@/lib/geo";
import { useToolStore } from "@/store/toolStore";
import { useUpazilaCentroids } from "./useUpazilaCentroids";

/** Everything that falls inside the radius-search circle. */
export function useRadiusAnalysis() {
  const center = useToolStore((s) => s.radiusCenter);
  const radiusKm = useToolStore((s) => s.radiusKm);
  const upazilas = useUpazilaCentroids();

  return useMemo(() => {
    if (!center) return null;
    return {
      center,
      radiusKm,
      areaKm2: Math.PI * radiusKm ** 2,
      pois: poisWithinRadius(center.position, radiusKm, allPois),
      upazilas: poisWithinRadius(center.position, radiusKm, upazilas),
    };
  }, [center, radiusKm, upazilas]);
}
