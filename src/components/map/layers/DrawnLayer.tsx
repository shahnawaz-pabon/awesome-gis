import L, { type LeafletMouseEvent } from "leaflet";
import { GeoJSON, Tooltip } from "react-leaflet";
import { featureMetrics } from "@/lib/geo";
import { formatArea, formatDistance } from "@/lib/format";
import { useDrawStore } from "@/store/drawStore";
import { isPickingTool, useToolStore } from "@/store/toolStore";
import type { DrawnFeature } from "@/types/geo";

const metricLabel = (f: DrawnFeature) => {
  const m = featureMetrics(f);
  if (m.area) return formatArea(m.area);
  if (m.length) return formatDistance(m.length);
  return null;
};

/** Renders the user's drawn shapes from the draw store. */
export function DrawnLayer() {
  const features = useDrawStore((s) => s.features);
  const editingId = useDrawStore((s) => s.editingId);

  return (
    <>
      {features
        // The shape being edited is drawn by ShapeEditor instead.
        .filter((f) => f.properties.visible && f.properties.id !== editingId)
        .map((f) => {
          const { id, color, name } = f.properties;
          const metric = metricLabel(f);
          return (
            <GeoJSON
                // Re-key on colour so style edits re-create the Leaflet layer.
                key={`${id}-${color}`}
                data={f}
                style={{ color, weight: 3, fillColor: color, fillOpacity: 0.2 }}
                pointToLayer={(_, latlng) =>
                  L.circleMarker(latlng, { radius: 8, color: "#fff", weight: 3, fillColor: color, fillOpacity: 1 })
                }
                eventHandlers={{
                  click: (e: LeafletMouseEvent) => {
                    const tools = useToolStore.getState();
                    if (tools.activeTool === "buffer") {
                      L.DomEvent.stop(e);
                      tools.setBufferSource({ kind: "drawn", id });
                    } else if (isPickingTool(tools.activeTool)) {
                      L.DomEvent.stop(e);
                      tools.pickPoint({ position: [e.latlng.lat, e.latlng.lng], label: name });
                    }
                  },
                }}
              >
                <Tooltip sticky className="measure-label">
                  {name}
                  {metric && ` · ${metric}`}
                </Tooltip>
              </GeoJSON>
          );
        })}
    </>
  );
}
