import type { LatLng, LatLngBounds } from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Rectangle, TileLayer, useMap } from "react-leaflet";
import { resolveBasemap } from "@/config/basemaps";
import { BRAND } from "@/config/palette";
import { useIsDark } from "@/hooks/useIsDark";
import { useMapStore } from "@/store/mapStore";

const ZOOM_OFFSET = 4;

/** Keeps the overview map centred on the main map, a few zoom levels out. */
function Follow({ bounds, zoom }: { bounds: LatLngBounds; zoom: number }) {
  const mini = useMap();
  useEffect(() => {
    mini.setView(bounds.getCenter(), Math.max(1, zoom - ZOOM_OFFSET), { animate: true });
  }, [mini, bounds, zoom]);
  return null;
}

/** Overview inset showing the current viewport as a rectangle. Click to jump. */
export function MiniMap() {
  const bounds = useMapStore((s) => s.bounds);
  const zoom = useMapStore((s) => s.zoom);
  const map = useMapStore((s) => s.map);
  const basemap = resolveBasemap("auto", useIsDark());
  const rectStyle = useMemo(() => ({ color: BRAND, weight: 2, fillOpacity: 0.15 }), []);

  if (!bounds) return null;
  return (
    <div className="glass pointer-events-auto size-36 overflow-hidden rounded-2xl p-1">
      <MapContainer
        className="size-full rounded-xl"
        center={bounds.getCenter()}
        zoom={Math.max(1, zoom - ZOOM_OFFSET)}
        zoomControl={false}
        attributionControl={false}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        touchZoom={false}
        keyboard={false}
        boxZoom={false}
      >
        <TileLayer key={basemap.url} className="tiles-auto" url={basemap.url} subdomains={basemap.subdomains ?? "abc"} />
        <Rectangle bounds={bounds} pathOptions={rectStyle} eventHandlers={{ click: () => map?.fitBounds(bounds) }} />
        <Follow bounds={bounds} zoom={zoom} />
        <ClickToPan />
      </MapContainer>
    </div>
  );
}

function ClickToPan() {
  const mini = useMap();
  const map = useMapStore((s) => s.map);
  useEffect(() => {
    const onClick = (e: { latlng: LatLng }) => map?.panTo(e.latlng);
    mini.on("click", onClick);
    return () => {
      mini.off("click", onClick);
    };
  }, [mini, map]);
  return null;
}
