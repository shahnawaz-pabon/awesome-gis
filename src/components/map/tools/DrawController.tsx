import "@geoman-io/leaflet-geoman-free";
import L from "leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { SHAPE_COLORS } from "@/config/map";
import { circlePolygon } from "@/lib/geo";
import { useDrawStore } from "@/store/drawStore";
import { toast } from "@/store/toastStore";
import { useToolStore } from "@/store/toolStore";
import type { DrawShape } from "@/types/geo";
import { createDotIcon } from "../markers";

/**
 * Drives Leaflet-Geoman from the tool store. Finished shapes are converted to
 * GeoJSON, handed to the draw store and the temporary Geoman layer is removed,
 * so the store stays the single source of truth (see DrawnLayer).
 */
export function DrawController() {
  const map = useMap();
  const shape = useToolStore((s) => s.drawShape);
  const nextColor = useDrawStore((s) => SHAPE_COLORS[s.features.length % SHAPE_COLORS.length]);

  useEffect(() => {
    map.pm.setGlobalOptions({ snappable: true, snapDistance: 15 });
  }, [map]);

  useEffect(() => {
    if (!shape) {
      map.pm.disableDraw();
      return;
    }
    map.pm.enableDraw(shape, {
      pathOptions: { color: nextColor, fillColor: nextColor, fillOpacity: 0.2, weight: 3 },
      templineStyle: { color: nextColor, dashArray: "6 6" },
      hintlineStyle: { color: nextColor, dashArray: "4 8" },
      markerStyle: { icon: createDotIcon(nextColor) },
      continueDrawing: false,
    });
    return () => {
      map.pm.disableDraw();
    };
  }, [map, shape, nextColor]);

  useEffect(() => {
    const onCreate = (e: { shape: string; layer: L.Layer }) => {
      const drawShape = e.shape as DrawShape;
      const { add } = useDrawStore.getState();
      if (e.layer instanceof L.Circle) {
        const c = e.layer.getLatLng();
        const radius = e.layer.getRadius();
        add(circlePolygon([c.lat, c.lng], radius / 1000).geometry, "Circle", { radius });
      } else {
        const geo = (e.layer as L.Polygon | L.Polyline | L.Marker).toGeoJSON();
        add(geo.geometry, drawShape);
      }
      map.removeLayer(e.layer);
      useToolStore.getState().setDrawShape(null);
      toast(`${drawShape} added to your layers`);
    };
    map.on("pm:create", onCreate);
    return () => {
      map.off("pm:create", onCreate);
    };
  }, [map]);

  return null;
}
