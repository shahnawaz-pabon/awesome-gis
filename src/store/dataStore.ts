import { create } from "zustand";
import { remoteDatasets } from "@/data/datasets";
import type { DistrictCollection, DivisionCollection, RiverCollection, UpazilaCollection } from "@/types/geo";

type Status = "idle" | "loading" | "ready" | "error";

interface DataState {
  status: Status;
  upazilas: UpazilaCollection | null;
  rivers: RiverCollection | null;
  districts: DistrictCollection | null;
  divisionAreas: DivisionCollection | null;
  load: () => Promise<void>;
}

const fetchJson = async <T>(path: string): Promise<T> => {
  const res = await fetch(`${import.meta.env.BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json() as Promise<T>;
};

/** Lazily fetches the large GeoJSON datasets once and shares them app-wide. */
export const useDataStore = create<DataState>()((set, get) => ({
  status: "idle",
  upazilas: null,
  rivers: null,
  districts: null,
  divisionAreas: null,
  load: async () => {
    if (get().status !== "idle") return;
    set({ status: "loading" });
    try {
      const [upazilas, rivers, districts, divisionAreas] = await Promise.all([
        fetchJson<UpazilaCollection>(remoteDatasets.upazilas),
        fetchJson<RiverCollection>(remoteDatasets.rivers),
        fetchJson<DistrictCollection>(remoteDatasets.districts),
        fetchJson<DivisionCollection>(remoteDatasets.divisionAreas),
      ]);
      set({ upazilas, rivers, districts, divisionAreas, status: "ready" });
    } catch (error) {
      console.error(error);
      set({ status: "error" });
    }
  },
}));
