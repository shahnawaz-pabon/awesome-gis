import type { LatLngBounds, Map as LeafletMap } from "leaflet";
import { create } from "zustand";
import type { LatLngTuple } from "@/types/geo";

interface MapState {
  map: LeafletMap | null;
  /** Current viewport, refreshed on every move — drives "in view" statistics. */
  bounds: LatLngBounds | null;
  zoom: number;
  cursor: LatLngTuple | null;
  setMap: (map: LeafletMap | null) => void;
  setView: (bounds: LatLngBounds, zoom: number) => void;
  setCursor: (cursor: LatLngTuple | null) => void;
  flyTo: (position: LatLngTuple, zoom?: number) => void;
}

/** Holds the Leaflet instance so UI outside <MapContainer> (sidebar, print) can drive the map. */
export const useMapStore = create<MapState>()((set, get) => ({
  map: null,
  bounds: null,
  zoom: 0,
  cursor: null,
  setMap: (map) => set({ map }),
  setView: (bounds, zoom) => set({ bounds, zoom }),
  setCursor: (cursor) => set({ cursor }),
  flyTo: (position, zoom = 12) => get().map?.flyTo(position, zoom, { duration: 1.2 }),
}));
