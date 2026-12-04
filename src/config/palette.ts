/**
 * Single source of truth for colours used outside CSS (map layers, markers,
 * charts). UI chrome uses the CSS tokens in styles/index.css instead.
 *
 * Teal + slate: one brand accent, muted cartographic overlay colours.
 */
export const BRAND = "#0d9488";

export const TOOL_COLORS = {
  measure: "#0d9488",
  route: "#0f766e",
  draw: "#d97706",
  radius: "#0284c7",
  buffer: "#059669",
} as const;

export const OVERLAY_COLORS = {
  places: "#c2410c",
  cities: "#0d9488",
  divisions: "#a16207",
  upazilas: "#6b7280",
  rivers: "#2b7bb9",
} as const;

export const LOCATION_COLOR = "#2563eb";
export const NEUTRAL = "#64748b";

/** Palette offered for user-drawn shapes. */
export const SHAPE_COLORS = ["#0d9488", "#0284c7", "#d97706", "#c2410c", "#059669", "#475569", "#be123c"];
