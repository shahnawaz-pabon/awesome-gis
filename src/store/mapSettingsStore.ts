import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BasemapId } from "@/config/basemaps";
import type { OverlayId } from "@/config/overlays";

export interface OverlayState {
  visible: boolean;
  opacity: number;
}

export type WidgetId = "scale" | "coordinates" | "minimap" | "legend";

interface MapSettingsState {
  basemap: BasemapId;
  overlays: Record<OverlayId, OverlayState>;
  widgets: Record<WidgetId, boolean>;
  setBasemap: (id: BasemapId) => void;
  setOverlay: (id: OverlayId, patch: Partial<OverlayState>) => void;
  toggleOverlay: (id: OverlayId) => void;
  toggleWidget: (id: WidgetId) => void;
  reset: () => void;
}

const defaults = {
  basemap: "auto" as BasemapId,
  overlays: {
    places: { visible: true, opacity: 1 },
    cities: { visible: true, opacity: 1 },
    divisions: { visible: false, opacity: 1 },
    upazilas: { visible: false, opacity: 0.6 },
    rivers: { visible: false, opacity: 0.8 },
    districts: { visible: false, opacity: 0.8 },
    divisionAreas: { visible: true, opacity: 0.7 },
  } satisfies Record<OverlayId, OverlayState>,
  widgets: { scale: true, coordinates: true, minimap: true, legend: true } satisfies Record<WidgetId, boolean>,
};

export const useMapSettingsStore = create<MapSettingsState>()(
  persist(
    (set) => ({
      ...defaults,
      setBasemap: (basemap) => set({ basemap }),
      setOverlay: (id, patch) => set((s) => ({ overlays: { ...s.overlays, [id]: { ...s.overlays[id], ...patch } } })),
      toggleOverlay: (id) =>
        set((s) => ({ overlays: { ...s.overlays, [id]: { ...s.overlays[id], visible: !s.overlays[id].visible } } })),
      toggleWidget: (id) => set((s) => ({ widgets: { ...s.widgets, [id]: !s.widgets[id] } })),
      reset: () => set(defaults),
    }),
    {
      name: "awesome-gis:map-settings",
      version: 1,
      // Settings saved before a layer or widget existed must still pick up its default.
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<MapSettingsState>;
        return {
          ...current,
          ...saved,
          overlays: { ...current.overlays, ...saved.overlays },
          widgets: { ...current.widgets, ...saved.widgets },
        };
      },
    }
  )
);
