import type { Feature, Geometry } from "geojson";
import { create } from "zustand";
import type { RouteProfile } from "@/lib/routing";
import type { DrawShape, LatLngTuple } from "@/types/geo";

export type ToolId = "measure" | "draw" | "radius" | "buffer";

/** Measure along roads (OSRM) or as the crow flies. */
export type MeasureMode = "road" | "straight";

export interface PickedPoint {
  position: LatLngTuple;
  /** Name of the marker the point snapped to, if any. */
  label?: string;
}

export type BufferSource =
  | { kind: "point"; position: LatLngTuple; label?: string }
  | { kind: "drawn"; id: string }
  | { kind: "river"; feature: Feature<Geometry> };

interface ToolState {
  activeTool: ToolId | null;
  measurePoints: PickedPoint[];
  measureMode: MeasureMode;
  routeProfile: RouteProfile;
  radiusCenter: PickedPoint | null;
  radiusKm: number;
  bufferSource: BufferSource | null;
  bufferKm: number;
  drawShape: DrawShape | null;

  setActiveTool: (tool: ToolId | null) => void;
  /** Routes a map/marker click to whichever tool is active. */
  pickPoint: (point: PickedPoint) => void;
  undoMeasurePoint: () => void;
  clearMeasure: () => void;
  setMeasureMode: (mode: MeasureMode) => void;
  setRouteProfile: (profile: RouteProfile) => void;
  setRadiusKm: (km: number) => void;
  clearRadius: () => void;
  setBufferSource: (source: BufferSource | null) => void;
  setBufferKm: (km: number) => void;
  setDrawShape: (shape: DrawShape | null) => void;
}

export const useToolStore = create<ToolState>()((set, get) => ({
  activeTool: null,
  measurePoints: [],
  measureMode: "road",
  routeProfile: "car",
  radiusCenter: null,
  radiusKm: 25,
  bufferSource: null,
  bufferKm: 5,
  drawShape: null,

  setActiveTool: (tool) => set({ activeTool: get().activeTool === tool ? null : tool, drawShape: null }),
  pickPoint: (point) => {
    switch (get().activeTool) {
      case "measure":
        set({ measurePoints: [...get().measurePoints, point] });
        break;
      case "radius":
        set({ radiusCenter: point });
        break;
      case "buffer":
        set({ bufferSource: { kind: "point", position: point.position, label: point.label } });
        break;
      default:
        break;
    }
  },
  undoMeasurePoint: () => set({ measurePoints: get().measurePoints.slice(0, -1) }),
  clearMeasure: () => set({ measurePoints: [] }),
  setMeasureMode: (measureMode) => set({ measureMode }),
  setRouteProfile: (routeProfile) => set({ routeProfile }),
  setRadiusKm: (radiusKm) => set({ radiusKm }),
  clearRadius: () => set({ radiusCenter: null }),
  setBufferSource: (bufferSource) => set({ bufferSource }),
  setBufferKm: (bufferKm) => set({ bufferKm }),
  setDrawShape: (drawShape) => set({ drawShape }),
}));

/** True when map clicks should be captured by a tool instead of opening popups. */
export const isPickingTool = (tool: ToolId | null) => tool === "measure" || tool === "radius" || tool === "buffer";
