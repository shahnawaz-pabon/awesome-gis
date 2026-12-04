import { describe, expect, it } from "vitest";
import { formatArea, formatCoord, formatDistance, formatDuration } from "./format";

describe("formatDistance", () => {
  it("uses metres under a kilometre", () => expect(formatDistance(0.4567)).toBe("457 m"));
  it("uses two decimals under 100 km", () => expect(formatDistance(12.345)).toBe("12.35 km"));
  it("rounds large distances", () => expect(formatDistance(1234.5)).toBe("1,235 km"));
});

describe("formatArea", () => {
  it("formats square metres", () => expect(formatArea(500)).toBe("500 m²"));
  it("formats hectares", () => expect(formatArea(25_000)).toBe("2.50 ha"));
  it("formats square kilometres", () => expect(formatArea(3_000_000)).toBe("3.00 km²"));
});

it("formats coordinates with hemisphere", () => {
  expect(formatCoord(-23.5, "lat")).toBe("23.50000° S");
});

describe("formatDuration", () => {
  it("formats minutes, hours and days", () => {
    expect(formatDuration(0.2)).toBe("1 min");
    expect(formatDuration(45)).toBe("45 min");
    expect(formatDuration(125)).toBe("2h 05m");
    expect(formatDuration(60 * 27)).toBe("1d 3h");
  });
});
