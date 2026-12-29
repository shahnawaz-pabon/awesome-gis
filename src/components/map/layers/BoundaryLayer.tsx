import L, { type Layer, type LeafletMouseEvent, type Path, type PathOptions } from "leaflet";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { OverlayId } from "@/config/overlays";
import { isPickingTool, useToolStore } from "@/store/toolStore";
import { AreaGeoJSON } from "./AreaGeoJSON";

interface BoundaryLayerProps<P> {
  id: OverlayId;
  data: FeatureCollection<Geometry, P>;
  opacity: number;
  name: (props: P) => string;
  style: (props: P) => PathOptions;
  popup: (feature: Feature<Geometry, P>) => string;
}

/** Interactive administrative areas: hover highlight, name tooltip, popup, tool picking. */
export function BoundaryLayer<P>({ id, data, opacity, name, style, popup }: BoundaryLayerProps<P>) {
  const onEachFeature = (feature: Feature<Geometry, P>, layer: Layer) => {
    const path = layer as Path;
    const base = style(feature.properties);
    path.bindTooltip(name(feature.properties), { sticky: true, className: "measure-label" });
    path.on({
      mouseover: () => path.setStyle({ weight: (base.weight ?? 1) + 1.5, fillOpacity: Math.max(0.35, opacity * 0.45) }),
      mouseout: () => path.setStyle(base),
      click: (e: LeafletMouseEvent) => {
        const tools = useToolStore.getState();
        if (isPickingTool(tools.activeTool)) {
          L.DomEvent.stop(e);
          tools.pickPoint({ position: [e.latlng.lat, e.latlng.lng], label: name(feature.properties) });
          return;
        }
        path.bindPopup(popup(feature), { minWidth: 220 }).openPopup(e.latlng);
      },
    });
  };

  return (
    <AreaGeoJSON
      id={id}
      // Re-mount when opacity changes so hover handlers capture the new base style.
      key={opacity}
      data={data}
      style={(f) => style(f?.properties as P)}
      onEachFeature={onEachFeature as never}
    />
  );
}
