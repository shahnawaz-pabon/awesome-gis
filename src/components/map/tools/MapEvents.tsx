import { useEffect } from "react";
import { useMap, useMapEvents } from "react-leaflet";
import { useMapStore } from "@/store/mapStore";
import { isPickingTool, useToolStore } from "@/store/toolStore";

/** Bridges Leaflet events into the stores (viewport, cursor, tool clicks). */
export function MapEvents() {
  const map = useMap();
  const setMap = useMapStore((s) => s.setMap);
  const setView = useMapStore((s) => s.setView);
  const setCursor = useMapStore((s) => s.setCursor);
  const activeTool = useToolStore((s) => s.activeTool);

  useEffect(() => {
    setMap(map);
    setView(map.getBounds(), map.getZoom());
    return () => setMap(null);
  }, [map, setMap, setView]);

  // Keep Leaflet in sync when the side panel opens/closes or the window resizes.
  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize({ animate: false }));
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  // Crosshair cursor while a picking tool is active.
  useEffect(() => {
    const el = map.getContainer().parentElement;
    el?.classList.toggle("crosshair-cursor", isPickingTool(activeTool));
  }, [map, activeTool]);

  useMapEvents({
    moveend: () => setView(map.getBounds(), map.getZoom()),
    mousemove: (e) => setCursor([e.latlng.lat, e.latlng.lng]),
    mouseout: () => setCursor(null),
    click: (e) => {
      const tools = useToolStore.getState();
      if (isPickingTool(tools.activeTool)) tools.pickPoint({ position: [e.latlng.lat, e.latlng.lng] });
    },
  });

  return null;
}
