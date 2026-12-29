import L, { type Map as LeafletMap } from "leaflet";
import type { OverlayId } from "@/config/overlays";

const PANE = "areas";
/** Bottom → top. */
const ORDER: OverlayId[] = ["divisionAreas", "districts", "upazilas", "rivers"];

const canvases = new WeakMap<LeafletMap, L.Canvas>();
const stacks = new WeakMap<LeafletMap, Map<OverlayId, L.GeoJSON>>();

/**
 * One canvas shared by every area and river layer. Separate canvases would each
 * cover the map and swallow the clicks meant for the layers below. Its pane sits
 * under the SVG pane, so drawn shapes stay clickable too.
 */
export function areaCanvas(map: LeafletMap): L.Canvas {
  let canvas = canvases.get(map);
  if (!canvas) {
    map.createPane(PANE).style.zIndex = "350";
    canvas = L.canvas({ pane: PANE, padding: 0.5, tolerance: 4 });
    canvases.set(map, canvas);
  }
  return canvas;
}

/** Keeps the drawing order fixed however the layers are toggled. Returns a cleanup. */
export function stackArea(map: LeafletMap, id: OverlayId, layer: L.GeoJSON) {
  const stack = stacks.get(map) ?? new Map<OverlayId, L.GeoJSON>();
  stacks.set(map, stack);
  stack.set(id, layer);
  ORDER.forEach((o) => stack.get(o)?.bringToFront());
  return () => {
    if (stack.get(id) === layer) stack.delete(id);
  };
}
