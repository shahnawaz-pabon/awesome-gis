import "@geoman-io/leaflet-geoman-free";
import L from "leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { circlePolygon, featureCenter } from "@/lib/geo";
import { useDrawStore } from "@/store/drawStore";
import type { DrawnFeature } from "@/types/geo";
import { createDotIcon } from "../markers";

type Editable = L.Polygon | L.Polyline | L.Circle | L.Marker;

function toLayer(feature: DrawnFeature): Editable {
  const { color, radius } = feature.properties;
  const style = { color, weight: 3, fillColor: color, fillOpacity: 0.25, dashArray: "6 6" };
  if (radius) return L.circle(featureCenter(feature), { ...style, radius });
  const group = L.geoJSON(feature, { style, pointToLayer: (_, latlng) => L.marker(latlng, { icon: createDotIcon(color, true) }) });
  return group.getLayers()[0] as Editable;
}

/** Shows drag handles on the shape being edited; EditBar saves or discards the draft. */
export function ShapeEditor() {
  const map = useMap();
  const editingId = useDrawStore((s) => s.editingId);

  useEffect(() => {
    const { features, setDraft } = useDrawStore.getState();
    const feature = features.find((f) => f.properties.id === editingId);
    if (!feature) return;

    const layer = toLayer(feature).addTo(map);
    layer.pm.enable({ allowSelfIntersection: true, snappable: true, draggable: true });
    const onEdit = () => {
      if (layer instanceof L.Circle) {
        const { lat, lng } = layer.getLatLng();
        setDraft({ geometry: circlePolygon([lat, lng], layer.getRadius() / 1000).geometry, radius: layer.getRadius() });
      } else {
        setDraft({ geometry: layer.toGeoJSON().geometry });
      }
    };
    layer.on("pm:edit", onEdit);
    return () => {
      layer.off("pm:edit", onEdit);
      layer.pm.disable();
      layer.remove();
    };
  }, [map, editingId]);

  return null;
}
