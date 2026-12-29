import type { LatLngBoundsExpression } from "leaflet";
import type { LatLngTuple } from "@/types/geo";

export const DEFAULT_CENTER: LatLngTuple = [23.685, 90.3563];
export const DEFAULT_ZOOM = 7;
export const MIN_ZOOM = 5;
export const MAX_ZOOM = 19;

/** Extent of the country itself. */
export const COUNTRY_BOUNDS: LatLngBoundsExpression = [
  [20.74, 88.01],
  [26.64, 92.68],
];

/** Generous bounds around Bangladesh so the user can't pan off into the void. */
export const MAX_BOUNDS: LatLngBoundsExpression = [
  [15, 80],
  [32, 100],
];

export { SHAPE_COLORS } from "./palette";
