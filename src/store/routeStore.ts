import { create } from "zustand";
import type { Route } from "@/lib/routing";

export type RouteStatus = "idle" | "loading" | "ready" | "error";

interface RouteState {
  status: RouteStatus;
  route: Route | null;
  error: string | null;
  set: (state: Partial<Pick<RouteState, "status" | "route" | "error">>) => void;
}

/** Result of the road-distance request for the current measure points (see useRouteSync). */
export const useRouteStore = create<RouteState>()((set) => ({
  status: "idle",
  route: null,
  error: null,
  set: (state) => set(state),
}));
