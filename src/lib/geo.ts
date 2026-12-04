import {
  area as turfArea,
  bearing as turfBearing,
  booleanPointInPolygon,
  buffer as turfBuffer,
  centroid,
  circle as turfCircle,
  distance as turfDistance,
  length as turfLength,
  point,
} from "@turf/turf";
import type { Feature, FeatureCollection, Geometry, MultiPolygon, Polygon } from "geojson";
import type { LatLngTuple, Poi } from "@/types/geo";

/** Leaflet uses [lat, lng]; GeoJSON uses [lng, lat]. */
export const toLngLat = ([lat, lng]: LatLngTuple): [number, number] => [lng, lat];
export const toLatLng = ([lng, lat]: number[]): LatLngTuple => [lat, lng];

export function distanceKm(a: LatLngTuple, b: LatLngTuple): number {
  return turfDistance(point(toLngLat(a)), point(toLngLat(b)), { units: "kilometers" });
}

/** Sum of every segment of a path, in kilometres. */
export function pathLengthKm(points: LatLngTuple[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) total += distanceKm(points[i - 1], points[i]);
  return total;
}

/** Initial bearing from a to b, normalised to 0–360°. */
export function bearingDeg(a: LatLngTuple, b: LatLngTuple): number {
  return (turfBearing(point(toLngLat(a)), point(toLngLat(b))) + 360) % 360;
}

const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export const compassLabel = (deg: number) => COMPASS[Math.round(deg / 45) % 8];

export interface PoiWithDistance<T extends Poi = Poi> {
  poi: T;
  distanceKm: number;
}

/** Points of interest inside a circle, nearest first. */
export function poisWithinRadius<T extends Poi>(center: LatLngTuple, radiusKm: number, pois: T[]): PoiWithDistance<T>[] {
  return pois
    .map((poi) => ({ poi, distanceKm: distanceKm(center, poi.position) }))
    .filter((r) => r.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

export function circlePolygon(center: LatLngTuple, radiusKm: number, steps = 96): Feature<Polygon> {
  return turfCircle(toLngLat(center), radiusKm, { steps, units: "kilometers" });
}

export type AreaFeature = Feature<Polygon | MultiPolygon>;

/** Buffers any geometry by the given distance; returns null for degenerate input. */
export function bufferFeature(feature: Feature<Geometry>, distanceKmValue: number): AreaFeature | null {
  if (distanceKmValue <= 0) return null;
  const result = turfBuffer(feature, distanceKmValue, { units: "kilometers", steps: 16 });
  return (result as AreaFeature | undefined) ?? null;
}

export function poisInArea<T extends Poi>(area: AreaFeature, pois: T[]): T[] {
  return pois.filter((poi) => booleanPointInPolygon(point(toLngLat(poi.position)), area));
}

export interface FeatureMetrics {
  /** Square metres; 0 for lines and points. */
  area: number;
  /** Kilometres; perimeter for polygons, length for lines. */
  length: number;
}

export function featureMetrics(feature: Feature<Geometry>): FeatureMetrics {
  const type = feature.geometry.type;
  if (type === "Polygon" || type === "MultiPolygon") {
    return { area: turfArea(feature), length: turfLength(feature, { units: "kilometers" }) };
  }
  if (type === "LineString" || type === "MultiLineString") {
    return { area: 0, length: turfLength(feature, { units: "kilometers" }) };
  }
  return { area: 0, length: 0 };
}

export function totalLengthKm(collection: FeatureCollection): number {
  return collection.features.reduce((sum, f) => sum + turfLength(f, { units: "kilometers" }), 0);
}

/** Representative [lat, lng] of any feature. */
export const featureCenter = (feature: Feature<Geometry>): LatLngTuple =>
  toLatLng(centroid(feature).geometry.coordinates);

/** Slippy-map tile coordinate that contains a point (used for basemap previews). */
export function latLngToTile([lat, lng]: LatLngTuple, z: number) {
  const n = 2 ** z;
  const rad = (lat * Math.PI) / 180;
  return {
    x: Math.floor(((lng + 180) / 360) * n),
    y: Math.floor(((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n),
  };
}
