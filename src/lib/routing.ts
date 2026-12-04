import type { LatLngTuple } from "@/types/geo";

/**
 * Road routing through the public OSRM instances run by FOSSGIS
 * (routing.openstreetmap.de): keyless, CORS-enabled, OpenStreetMap data.
 * Fair use only — requests are debounced and cached by the caller.
 */
export type RouteProfile = "car" | "bike" | "foot";

export interface RouteLeg {
  distanceKm: number;
  durationMin: number;
}

export interface Route {
  distanceKm: number;
  durationMin: number;
  legs: RouteLeg[];
  /** Route geometry in [lat, lng]. */
  path: LatLngTuple[];
}

const ROUTING_BASE = "https://routing.openstreetmap.de";

export function routeUrl(points: LatLngTuple[], profile: RouteProfile): string {
  const coords = points.map(([lat, lng]) => `${lng.toFixed(6)},${lat.toFixed(6)}`).join(";");
  return `${ROUTING_BASE}/routed-${profile}/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=false`;
}

interface OsrmResponse {
  code: string;
  message?: string;
  routes?: {
    distance: number;
    duration: number;
    legs: { distance: number; duration: number }[];
    geometry: { coordinates: [number, number][] };
  }[];
}

/** Converts an OSRM response into a Route, or throws with a readable message. */
export function parseOsrm(json: OsrmResponse): Route {
  const route = json.routes?.[0];
  if (json.code !== "Ok" || !route) {
    throw new Error(json.code === "NoRoute" ? "No road connects these points" : json.message ?? "Routing failed");
  }
  return {
    distanceKm: route.distance / 1000,
    durationMin: route.duration / 60,
    legs: route.legs.map((l) => ({ distanceKm: l.distance / 1000, durationMin: l.duration / 60 })),
    path: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
  };
}

const cache = new Map<string, Route>();

export async function fetchRoute(points: LatLngTuple[], profile: RouteProfile, signal?: AbortSignal): Promise<Route> {
  const url = routeUrl(points, profile);
  const hit = cache.get(url);
  if (hit) return hit;
  let res: Response;
  try {
    res = await fetch(url, { signal });
  } catch (err) {
    if (signal?.aborted) throw err;
    throw new Error("Routing service unreachable. Check your connection.");
  }
  if (!res.ok && res.status !== 400) throw new Error(`Routing service unavailable (${res.status})`);
  const route = parseOsrm((await res.json()) as OsrmResponse);
  cache.set(url, route);
  return route;
}
