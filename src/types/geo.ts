import type { Feature, FeatureCollection, MultiLineString, MultiPolygon, Geometry, Polygon } from "geojson";

/** [latitude, longitude] — the order Leaflet expects. */
export type LatLngTuple = [number, number];

export type PoiKind = "place" | "city" | "division" | "upazila";

/** A point of interest rendered as a marker and searchable from the sidebar. */
export interface Poi {
  id: string;
  kind: PoiKind;
  name: string;
  position: LatLngTuple;
  subtitle?: string;
}

export type PlaceCategory = "Historical" | "Natural" | "Religious" | "Cultural";

export interface PhotoCredit {
  author: string;
  license: string;
  url: string;
}

export interface Place extends Poi {
  kind: "place";
  category: PlaceCategory;
  description: string;
  picture: string;
  /** Photo attribution, required by the Creative Commons licences. */
  credit: PhotoCredit;
  link: string;
}

export interface City extends Poi {
  kind: "city";
  division: string;
  population: number;
  populationProper: number;
  capital: "primary" | "admin" | "minor" | "";
}

export interface Division extends Poi {
  kind: "division";
  banglaName: string;
}

export interface UpazilaProps {
  NAME_1: string;
  NAME_2: string;
  NAME_3: string;
  NAME_4: string;
}

export type UpazilaCollection = FeatureCollection<MultiPolygon, UpazilaProps>;
export interface DistrictProps {
  district: string;
  division: string;
}

type Areal = MultiPolygon | Polygon;
export type DistrictCollection = FeatureCollection<Areal, DistrictProps>;
export type DivisionCollection = FeatureCollection<Areal, { division: string }>;
export type RiverCollection = FeatureCollection<MultiLineString, Record<string, unknown>>;

export type DrawShape = "Polygon" | "Rectangle" | "Line" | "Circle" | "Marker";

export interface DrawnProps {
  id: string;
  name: string;
  shape: DrawShape;
  color: string;
  visible: boolean;
  /** Only set for circles, in metres. */
  radius?: number;
  createdAt: number;
}

export type DrawnFeature = Feature<Geometry, DrawnProps>;
