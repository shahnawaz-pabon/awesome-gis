import { describe, expect, it } from "vitest";
import type { Poi } from "@/types/geo";
import {
  bearingDeg,
  bufferFeature,
  circlePolygon,
  compassLabel,
  distanceKm,
  featureMetrics,
  latLngToTile,
  pathLengthKm,
  poisInArea,
  poisWithinRadius,
} from "./geo";

const dhaka: [number, number] = [23.8103, 90.4125];
const chattogram: [number, number] = [22.3569, 91.7832];

const poi = (id: string, position: [number, number]): Poi => ({ id, kind: "city", name: id, position });

describe("distance helpers", () => {
  it("measures the Dhaka–Chattogram great-circle distance", () => {
    expect(distanceKm(dhaka, chattogram)).toBeCloseTo(213, -1);
  });

  it("sums every segment of a path", () => {
    const leg = distanceKm(dhaka, chattogram);
    expect(pathLengthKm([dhaka, chattogram, dhaka])).toBeCloseTo(leg * 2, 6);
    expect(pathLengthKm([dhaka])).toBe(0);
  });

  it("computes a south-easterly bearing to Chattogram", () => {
    const deg = bearingDeg(dhaka, chattogram);
    expect(deg).toBeGreaterThan(90);
    expect(deg).toBeLessThan(180);
    expect(compassLabel(deg)).toBe("SE");
  });
});

describe("spatial queries", () => {
  const pois = [poi("near", [23.82, 90.42]), poi("far", chattogram)];

  it("returns pois within a radius, nearest first", () => {
    const hits = poisWithinRadius(dhaka, 50, pois);
    expect(hits.map((h) => h.poi.id)).toEqual(["near"]);
  });

  it("finds pois inside a buffered area", () => {
    const area = bufferFeature({ type: "Feature", properties: {}, geometry: { type: "Point", coordinates: [90.4125, 23.8103] } }, 10);
    expect(area).not.toBeNull();
    expect(poisInArea(area!, pois).map((p) => p.id)).toEqual(["near"]);
  });

  it("returns null for a zero-distance buffer", () => {
    expect(bufferFeature(circlePolygon(dhaka, 1), 0)).toBeNull();
  });
});

describe("featureMetrics", () => {
  it("approximates a circle's area", () => {
    const { area } = featureMetrics(circlePolygon(dhaka, 1, 256));
    expect(area / 1_000_000).toBeCloseTo(Math.PI, 1);
  });
});

describe("latLngToTile", () => {
  it("locates Dhaka on zoom-6 tile 48/27", () => {
    expect(latLngToTile(dhaka, 6)).toEqual({ x: 48, y: 27 });
  });
});
