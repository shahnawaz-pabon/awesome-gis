import { describe, expect, it } from "vitest";
import { describeWeather } from "./weather";

describe("describeWeather", () => {
  it.each([
    [0, true, "sun"],
    [0, false, "moon"],
    [2, true, "partly"],
    [3, true, "cloud"],
    [45, true, "fog"],
    [53, true, "rain"],
    [65, true, "rain"],
    [75, true, "cloud"],
    [81, false, "rain"],
    [95, true, "storm"],
  ] as const)("maps code %i (day: %s) to %s", (code, day, kind) => {
    expect(describeWeather(code, day).kind).toBe(kind);
  });
});
