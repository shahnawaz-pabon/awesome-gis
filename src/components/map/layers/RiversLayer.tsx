import L, { type Layer, type LeafletMouseEvent, type Path } from "leaflet";
import type { Feature, Geometry } from "geojson";
import { useMemo } from "react";
import { GeoJSON } from "react-leaflet";
import { canvasRenderer } from "../canvasRenderer";
import { overlayColor } from "@/config/overlays";
import { useDataStore } from "@/store/dataStore";
import { useToolStore } from "@/store/toolStore";

const color = overlayColor("rivers");

/** River network; in buffer mode a click selects the segment as buffer source. */
export function RiversLayer({ opacity }: { opacity: number }) {
  const data = useDataStore((s) => s.rivers);
  const renderer = useMemo(() => L.canvas({ padding: 0.5, tolerance: 6 }), []);
  const style = useMemo(() => ({ color, weight: 1.6, opacity }), [opacity]);

  if (!data) return null;

  const onEachFeature = (feature: Feature<Geometry>, layer: Layer) => {
    const path = layer as Path;
    path.on({
      mouseover: () => path.setStyle({ weight: 4 }),
      mouseout: () => path.setStyle(style),
      click: (e: LeafletMouseEvent) => {
        const tools = useToolStore.getState();
        if (tools.activeTool === "buffer") {
          L.DomEvent.stop(e);
          tools.setBufferSource({ kind: "river", feature });
        } else if (tools.activeTool) {
          // Let measure / radius tools receive the click as a normal map point.
          L.DomEvent.stop(e);
          tools.pickPoint({ position: [e.latlng.lat, e.latlng.lng], label: "River" });
        }
      },
    });
  };

  return <GeoJSON key={opacity} data={data} style={style} {...canvasRenderer(renderer)} onEachFeature={onEachFeature} />;
}
