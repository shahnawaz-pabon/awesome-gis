import { create } from "zustand";
import { remoteDatasets } from "@/data/datasets";
import type { RiverCollection, UpazilaCollection } from "@/types/geo";

type Status = "idle" | "loading" | "ready" | "error";

interface DataState {
  status: Status;
  upazilas: UpazilaCollection | null;
  rivers: RiverCollection | null;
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
  load: async () => {
    if (get().status !== "idle") return;
    set({ status: "loading" });
    try {
      const [upazilas, rivers] = await Promise.all([
        fetchJson<UpazilaCollection>(remoteDatasets.upazilas),
        fetchJson<RiverCollection>(remoteDatasets.rivers),
      ]);
      set({ upazilas, rivers, status: "ready" });
    } catch (error) {
      console.error(error);
      set({ status: "error" });
    }
  },
}));
