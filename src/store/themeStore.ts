import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

export const resolveIsDark = (mode: ThemeMode) => mode === "dark" || (mode === "system" && prefersDark());

/** Persisted under the same key index.html reads to avoid a flash of the wrong theme. */
export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: "system",
      setMode: (mode) => set({ mode }),
      toggle: () => set({ mode: resolveIsDark(get().mode) ? "light" : "dark" }),
    }),
    { name: "awesome-gis:theme" }
  )
);
