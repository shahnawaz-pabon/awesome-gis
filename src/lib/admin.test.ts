/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { DistrictCollection, UpazilaCollection } from "@/types/geo";
import { districtName, divisionName } from "./admin";

const read = <T,>(name: string) => JSON.parse(readFileSync(`public/data/${name}.geojson`, "utf8")) as T;

describe("administrative names", () => {
  it("uses current spellings and divisions", () => {
    expect(districtName({ NAME_3: "Jessore" })).toBe("Jashore");
    expect(divisionName({ NAME_1: "Rajshahi", NAME_3: "Rongpur" })).toBe("Rangpur");
    expect(divisionName({ NAME_1: "Dhaka", NAME_3: "Nasirabad" })).toBe("Mymensingh");
    expect(divisionName({ NAME_1: "Khulna", NAME_3: "Pirojpur" })).toBe("Barishal");
  });

  it("agrees with the published district boundaries", () => {
    const pairs = new Set(read<UpazilaCollection>("bd-upazilas").features.map((f) => `${districtName(f.properties)}/${divisionName(f.properties)}`));
    const published = read<DistrictCollection>("bd-districts").features.map((f) => `${f.properties.district}/${f.properties.division}`);
    expect(published).toHaveLength(64);
    expect([...pairs].sort()).toEqual(published.sort());
  });
});
