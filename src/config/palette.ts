/**
 * Single source of truth for colours used outside CSS (map layers, markers,
 * charts). UI chrome uses the CSS tokens in styles/index.css instead.
 *
 * The hues are the layer colours of shahnawaz-pabon.github.io.
 */
export const BRAND = "#0f766e";

export const TOOL_COLORS = {
  measure: "#0f766e",
  route: "#4338ca",
  draw: "#b45309",
  radius: "#0369a1",
  buffer: "#6d28d9",
} as const;

export const OVERLAY_COLORS = {
  places: "#be123c",
  cities: "#0f766e",
  divisions: "#b45309",
  divisionAreas: "#4f46e5",
  districts: "#6d28d9",
  upazilas: "#64748b",
  rivers: "#0284c7",
} as const;

/** One hue per division for the boundary layer. */
export const DIVISION_COLORS: Record<string, string> = {
  Dhaka: "#4f46e5",
  Chattogram: "#0284c7",
  Khulna: "#15803d",
  Rajshahi: "#d97706",
  Barishal: "#0d9488",
  Sylhet: "#7c3aed",
  Rangpur: "#e11d48",
  Mymensingh: "#c026d3",
};

/** Card backgrounds for places without a photo. */
export const CATEGORY_COLORS = { Historical: "#4338ca", Cultural: "#a21caf", Religious: "#0369a1", Natural: "#0f766e" } as const;

export const QUIZ_COLORS = { idle: "#4f46e5", correct: "#16a34a", wrong: "#e11d48" } as const;

export const LOCATION_COLOR = "#2563eb";
export const NEUTRAL = "#64748b";

/** Palette offered for user-drawn shapes. */
export const SHAPE_COLORS = ["#0f766e", "#0369a1", "#b45309", "#a21caf", "#15803d", "#6d28d9", "#be123c"];
