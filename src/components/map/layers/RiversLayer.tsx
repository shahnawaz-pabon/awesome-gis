import L, { type Layer, type LeafletMouseEvent, type Path } from "leaflet";
import type { Feature, Geometry } from "geojson";
import { useMemo } from "react";
import { overlayColor } from "@/config/overlays";
import { useDataStore } from "@/store/dataStore";
import { useToolStore } from "@/store/toolStore";
import { AreaGeoJSON } from "./AreaGeoJSON";

const color = overlayColor("rivers");

/**
 * River network. Segments only react in buffer mode, where a click selects one
 * as the source; otherwise clicks fall through to the areas below.
 */
export function RiversLayer({ opacity }: { opacity: number }) {
  const data = useDataStore((s) => s.rivers);
  const interactive = useToolStore((s) => s.activeTool === "buffer");
  const style = useMemo(() => ({ color, weight: 1.6, opacity }), [opacity]);

  if (!data) return null;

  const onEachFeature = (feature: Feature<Geometry>, layer: Layer) => {
    const path = layer as Path;
    path.on({
      mouseover: () => path.setStyle({ weight: 4 }),
      mouseout: () => path.setStyle(style),
      click: (e: LeafletMouseEvent) => {
        L.DomEvent.stop(e);
        useToolStore.getState().setBufferSource({ kind: "river", feature });
      },
    });
  };

  return (
    <AreaGeoJSON
      id="rivers"
      // Leaflet reads `interactive` only when a layer is created.
      key={`${opacity}-${interactive}`}
      data={data}
      style={style}
      interactive={interactive}
      onEachFeature={onEachFeature}
    />
  );
}
