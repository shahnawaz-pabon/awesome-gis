export type BasemapId = "auto" | "streets" | "humanitarian" | "esri-streets" | "satellite" | "topo";

export interface Basemap {
  id: BasemapId;
  name: string;
  description: string;
  url: string;
  attribution: string;
  subdomains?: string;
  /** Highest zoom the server actually has tiles for; Leaflet upsamples beyond it. */
  maxNativeZoom?: number;
}

const OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services";

// Keyless providers only, all of which send CORS headers (needed for PNG export).
const esriLightGray = {
  url: `${ESRI}/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`,
  attribution: "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",
  maxNativeZoom: 16,
};

const esriDarkGray = {
  ...esriLightGray,
  url: `${ESRI}/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,
};

export const BASEMAPS: Basemap[] = [
  { id: "auto", name: "Adaptive", description: "Light or dark canvas that follows the theme", ...esriLightGray },
  {
    id: "streets",
    name: "OpenStreetMap",
    description: "Classic community map",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: OSM_ATTR,
    maxNativeZoom: 19,
  },
  {
    id: "humanitarian",
    name: "Humanitarian",
    description: "OSM HOT style",
    url: "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png",
    attribution: `${OSM_ATTR}, tiles by HOT / OSM France`,
    subdomains: "abc",
    maxNativeZoom: 19,
  },
  {
    id: "esri-streets",
    name: "Esri Streets",
    description: "Detailed street map",
    url: `${ESRI}/World_Street_Map/MapServer/tile/{z}/{y}/{x}`,
    attribution: "Tiles &copy; Esri",
    maxNativeZoom: 19,
  },
  {
    id: "satellite",
    name: "Satellite",
    description: "Esri World Imagery",
    url: `${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`,
    attribution: "Tiles &copy; Esri, Maxar, Earthstar Geographics",
    maxNativeZoom: 19,
  },
  {
    id: "topo",
    name: "Topographic",
    description: "OpenTopoMap relief",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: `${OSM_ATTR}, SRTM | &copy; <a href="https://opentopomap.org">OpenTopoMap</a>`,
    subdomains: "abc",
    maxNativeZoom: 17,
  },
];

/** Resolves the basemap to render, swapping the adaptive one for the current theme. */
export function resolveBasemap(id: BasemapId, isDark: boolean): Basemap {
  const base = BASEMAPS.find((b) => b.id === id) ?? BASEMAPS[0];
  if (base.id === "auto" && isDark) return { ...base, ...esriDarkGray };
  return base;
}

/** Builds a preview tile URL for a given tile coordinate (used by the basemap gallery). */
export function tileUrl(basemap: Basemap, z: number, x: number, y: number): string {
  return basemap.url
    .replace("{s}", basemap.subdomains?.[0] ?? "a")
    .replace("{z}", String(z))
    .replace("{x}", String(x))
    .replace("{y}", String(y));
}
