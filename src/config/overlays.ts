import { NEUTRAL, OVERLAY_COLORS } from "./palette";

export type OverlayId = "places" | "cities" | "divisions" | "upazilas" | "rivers";

export interface OverlayMeta {
  id: OverlayId;
  name: string;
  description: string;
  color: string;
}

/** Thematic layers, in the order they appear in the Layouts panel and legend. */
export const OVERLAYS: OverlayMeta[] = [
  { id: "places", name: "Places of interest", description: "Heritage & natural sites", color: OVERLAY_COLORS.places },
  { id: "cities", name: "Major cities", description: "Sized by population", color: OVERLAY_COLORS.cities },
  { id: "divisions", name: "Division HQs", description: "Administrative centres", color: OVERLAY_COLORS.divisions },
  { id: "upazilas", name: "Upazila boundaries", description: "463 sub-districts", color: OVERLAY_COLORS.upazilas },
  { id: "rivers", name: "Rivers", description: "Hydrographic network", color: OVERLAY_COLORS.rivers },
];

export const overlayColor = (id: OverlayId) => OVERLAYS.find((o) => o.id === id)?.color ?? NEUTRAL;
