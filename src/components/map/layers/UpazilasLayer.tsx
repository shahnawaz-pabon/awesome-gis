import L, { type Layer, type LeafletMouseEvent, type Path } from "leaflet";
import type { Feature, MultiPolygon } from "geojson";
import { useMemo } from "react";
import { GeoJSON } from "react-leaflet";
import { canvasRenderer } from "../canvasRenderer";
import { overlayColor } from "@/config/overlays";
import { divisionAliases } from "@/data/datasets";
import { featureMetrics } from "@/lib/geo";
import { formatArea } from "@/lib/format";
import { useDataStore } from "@/store/dataStore";
import { isPickingTool, useToolStore } from "@/store/toolStore";
import type { UpazilaProps } from "@/types/geo";

const color = overlayColor("upazilas");

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function popupHtml(f: Feature<MultiPolygon, UpazilaProps>) {
  const p = f.properties;
  const division = divisionAliases[p.NAME_1] ?? p.NAME_1;
  return `
    <div class="p-3.5 space-y-1 text-fg">
      <div class="text-[10px] uppercase tracking-wider text-muted">Upazila</div>
      <div class="text-[15px] font-semibold">${escape(p.NAME_4)}</div>
      <div class="text-xs text-muted">${escape(p.NAME_3)} · ${escape(p.NAME_2)} · ${escape(division)}</div>
      <div class="pt-1 text-xs"><span class="text-muted">Area:</span> <b>${formatArea(featureMetrics(f).area)}</b></div>
    </div>`;
}

/** Upazila (sub-district) polygons, drawn on a canvas renderer for performance. */
export function UpazilasLayer({ opacity }: { opacity: number }) {
  const data = useDataStore((s) => s.upazilas);
  const renderer = useMemo(() => L.canvas({ padding: 0.5 }), []);

  const baseStyle = useMemo(
    () => ({ color, weight: 0.8, opacity: Math.min(1, opacity + 0.2), fillColor: color, fillOpacity: opacity * 0.18 }),
    [opacity]
  );

  if (!data) return null;

  const onEachFeature = (feature: Feature<MultiPolygon, UpazilaProps>, layer: Layer) => {
    const path = layer as Path;
    path.bindTooltip(feature.properties.NAME_4, { sticky: true, className: "measure-label" });
    path.on({
      mouseover: () => path.setStyle({ weight: 2.5, fillOpacity: Math.max(0.35, opacity * 0.45) }),
      mouseout: () => path.setStyle(baseStyle),
      click: (e: LeafletMouseEvent) => {
        const tools = useToolStore.getState();
        if (isPickingTool(tools.activeTool)) {
          L.DomEvent.stop(e);
          tools.pickPoint({ position: [e.latlng.lat, e.latlng.lng], label: feature.properties.NAME_4 });
          return;
        }
        path.bindPopup(popupHtml(feature), { minWidth: 220 }).openPopup(e.latlng);
      },
    });
  };

  return (
    <GeoJSON
      // Re-mount when opacity changes so hover handlers capture the new base style.
      key={opacity}
      data={data}
      style={baseStyle}
      {...canvasRenderer(renderer)}
      onEachFeature={onEachFeature as never}
    />
  );
}
