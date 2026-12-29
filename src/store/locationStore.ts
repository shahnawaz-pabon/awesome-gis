import L from "leaflet";
import { create } from "zustand";
import { DEFAULT_CENTER, DEFAULT_ZOOM, MAX_BOUNDS } from "@/config/map";
import type { LatLngTuple } from "@/types/geo";
import { useMapStore } from "./mapStore";
import { toast } from "./toastStore";

interface LocationState {
  /** Which of the two views the location button last switched to. */
  view: "main" | "locating" | "here";
  position: LatLngTuple | null;
  accuracy: number;
  toggle: () => void;
  /** Returns to the view the map opens with. */
  showMain: () => void;
  found: (position: LatLngTuple, accuracy: number) => void;
  failed: (message: string) => void;
}

const HERE_ZOOM = 14;

export const useLocationStore = create<LocationState>()((set, get) => ({
  view: "main",
  position: null,
  accuracy: 0,

  toggle: () => {
    const map = useMapStore.getState().map;
    if (!map || get().view === "locating") return;
    if (get().view === "here") return get().showMain();
    set({ view: "locating" });
    map.locate({ enableHighAccuracy: true, timeout: 15_000 });
  },

  showMain: () => {
    const map = useMapStore.getState().map;
    set({ view: "main" });
    if (!map) return;
    map.stopLocate();
    map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 1.5 });
    // Limit panning again once the map is back, unless the user has gone elsewhere since.
    map.once("moveend", () => get().view === "main" && map.setMaxBounds(MAX_BOUNDS));
  },

  found: (position, accuracy) => {
    const map = useMapStore.getState().map;
    if (get().view !== "locating") return;
    set({ view: "here", position, accuracy });
    // The panning limits surround Bangladesh and would pull a user abroad straight back.
    map?.setMaxBounds(L.latLngBounds([]));
    map?.flyTo(position, HERE_ZOOM, { duration: 2 });
  },

  failed: (message) => {
    if (get().view !== "locating") return;
    set({ view: "main" });
    toast(`Couldn't get your location: ${message}`, "error");
  },
}));
