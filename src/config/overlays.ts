import { NEUTRAL, OVERLAY_COLORS } from "./palette";

export type OverlayId = "places" | "cities" | "divisions" | "rivers" | "upazilas" | "districts" | "divisionAreas";

export interface OverlayMeta {
  id: OverlayId;
  name: string;
  description: string;
  color: string;
}

/** Thematic layers, top of the map first. The layer stack and legend use this order. */
export const OVERLAYS: OverlayMeta[] = [
  { id: "places", name: "Places of interest", description: "Heritage & natural sites", color: OVERLAY_COLORS.places },
  { id: "cities", name: "Major cities", description: "Sized by population", color: OVERLAY_COLORS.cities },
  { id: "divisions", name: "Division HQs", description: "Administrative centres", color: OVERLAY_COLORS.divisions },
  { id: "rivers", name: "Rivers", description: "Hydrographic network", color: OVERLAY_COLORS.rivers },
  { id: "upazilas", name: "Upazilas", description: "463 sub-district (thana) areas", color: OVERLAY_COLORS.upazilas },
  { id: "districts", name: "Districts", description: "64 zila boundaries", color: OVERLAY_COLORS.districts },
  { id: "divisionAreas", name: "Divisions", description: "8 division areas", color: OVERLAY_COLORS.divisionAreas },
];

export const overlayColor = (id: OverlayId) => OVERLAYS.find((o) => o.id === id)?.color ?? NEUTRAL;
