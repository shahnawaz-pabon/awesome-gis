import type { GeoJSON as LeafletGeoJSON } from "leaflet";
import { useEffect, useRef } from "react";
import { GeoJSON, useMap, type GeoJSONProps } from "react-leaflet";
import type { OverlayId } from "@/config/overlays";
import { areaCanvas, stackArea } from "../areaCanvas";
import { canvasRenderer } from "../canvasRenderer";

/** GeoJSON drawn on the shared area canvas, at its fixed place in the layer order. */
export function AreaGeoJSON({ id, ...props }: GeoJSONProps & { id: OverlayId }) {
  const map = useMap();
  const ref = useRef<LeafletGeoJSON>(null);
  useEffect(() => (ref.current ? stackArea(map, id, ref.current) : undefined), [map, id]);
  return <GeoJSON ref={ref} {...props} {...canvasRenderer(areaCanvas(map))} />;
}
