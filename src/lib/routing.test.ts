import { describe, expect, it } from "vitest";
import { parseOsrm, routeUrl } from "./routing";

describe("routeUrl", () => {
  it("orders coordinates lng,lat and picks the profile", () => {
    const url = routeUrl([[23.8, 90.4], [24.9, 91.87]], "bike");
    expect(url).toContain("/routed-bike/route/v1/driving/90.400000,23.800000;91.870000,24.900000");
  });
});

describe("parseOsrm", () => {
  it("converts metres/seconds and flips coordinates", () => {
    const route = parseOsrm({
      code: "Ok",
      routes: [
        {
          distance: 12_500,
          duration: 900,
          legs: [{ distance: 12_500, duration: 900 }],
          geometry: { coordinates: [[90.4, 23.8], [90.5, 23.9]] },
        },
      ],
    });
    expect(route.distanceKm).toBe(12.5);
    expect(route.durationMin).toBe(15);
    expect(route.path[0]).toEqual([23.8, 90.4]);
  });

  it("throws a readable error when no route exists", () => {
    expect(() => parseOsrm({ code: "NoRoute" })).toThrow("No road connects these points");
  });
});
