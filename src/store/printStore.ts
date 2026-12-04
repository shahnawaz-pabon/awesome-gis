import { create } from "zustand";

export type Orientation = "landscape" | "portrait";

interface PrintState {
  title: string;
  subtitle: string;
  orientation: Orientation;
  showLegend: boolean;
  /** True while the on-screen print sheet is shown (printing or exporting). */
  preparing: boolean;
  set: (patch: Partial<Omit<PrintState, "set">>) => void;
}

export const usePrintStore = create<PrintState>()((set) => ({
  title: "Bangladesh at a glance",
  subtitle: "Generated with Awesome GIS",
  orientation: "landscape",
  showLegend: true,
  preparing: false,
  set: (patch) => set(patch),
}));
