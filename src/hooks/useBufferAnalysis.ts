import type { Feature, Geometry } from "geojson";
import { useMemo } from "react";
import { allPois } from "@/data/datasets";
import { bufferFeature, featureMetrics, poisInArea, toLngLat } from "@/lib/geo";
import { useDrawStore } from "@/store/drawStore";
import { useToolStore, type BufferSource } from "@/store/toolStore";
import { useUpazilaCentroids } from "./useUpazilaCentroids";

/** Stable identity of a source, used to re-key Leaflet layers when it changes. */
function sourceKey(source: BufferSource): string {
  switch (source.kind) {
    case "point":
      return `pt:${source.position.join(",")}`;
    case "drawn":
      return `drawn:${source.id}`;
    case "river":
      return `river:${source.feature.id ?? JSON.stringify(source.feature.geometry).length}`;
  }
}

function resolveSource(source: BufferSource, drawn: ReturnType<typeof useDrawStore.getState>["features"]) {
  switch (source.kind) {
    case "point":
      return {
        label: source.label ?? "Selected point",
        feature: { type: "Feature", properties: {}, geometry: { type: "Point", coordinates: toLngLat(source.position) } } as Feature<Geometry>,
      };
    case "drawn": {
      const f = drawn.find((d) => d.properties.id === source.id);
      return f ? { label: f.properties.name, feature: f as Feature<Geometry> } : null;
    }
    case "river":
      return { label: "River segment", feature: source.feature };
  }
}

/** Buffer polygon around the selected source plus what falls inside it. */
export function useBufferAnalysis() {
  const source = useToolStore((s) => s.bufferSource);
  const km = useToolStore((s) => s.bufferKm);
  const drawn = useDrawStore((s) => s.features);
  const upazilas = useUpazilaCentroids();

  return useMemo(() => {
    if (!source) return null;
    const resolved = resolveSource(source, drawn);
    if (!resolved) return null;
    const area = bufferFeature(resolved.feature, km);
    if (!area) return null;
    return {
      key: `${sourceKey(source)}@${km}`,
      label: resolved.label,
      source: resolved.feature,
      area,
      metrics: featureMetrics(area),
      pois: poisInArea(area, allPois),
      upazilas: poisInArea(area, upazilas),
    };
  }, [source, km, drawn, upazilas]);
}
