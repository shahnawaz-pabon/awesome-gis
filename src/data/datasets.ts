import type { City, Division, Poi } from "@/types/geo";
import rawCities from "./bd-cities.json";
import rawDivisions from "./bd-divisions.json";
import { places } from "./places";

/** Normalises the raw city JSON (string numbers) into typed records. */
export const cities: City[] = rawCities.map((c) => ({
  id: `city-${c.city.toLowerCase().replace(/\s+/g, "-")}`,
  kind: "city",
  name: c.city,
  subtitle: `${c.admin_name} division`,
  division: c.admin_name,
  position: [Number(c.lat), Number(c.lng)],
  population: Number(c.population) || 0,
  populationProper: Number(c.population_proper) || 0,
  capital: (c.capital as City["capital"]) ?? "",
}));

export const divisions: Division[] = rawDivisions.map((d) => ({
  id: `division-${d.id}`,
  kind: "division",
  name: d.name,
  banglaName: d.bn_name,
  subtitle: `${d.bn_name} · Division`,
  position: [Number(d.lat), Number(d.long)],
}));

export { places };

/** Every searchable point of interest, used by search, radius and buffer tools. */
export const allPois: Poi[] = [...places, ...cities, ...divisions];

/** Paths of the large GeoJSON files served from /public/data and fetched lazily. */
export const remoteDatasets = {
  upazilas: "data/bd-upazilas.geojson",
  rivers: "data/bd-rivers.geojson",
  districts: "data/bd-districts.geojson",
  divisionAreas: "data/bd-divisions.geojson",
} as const;
