import { create } from "zustand";

export type PanelId = "explore" | "tools" | "statistics" | "layouts";

interface UiState {
  activePanel: PanelId;
  panelOpen: boolean;
  printDialogOpen: boolean;
  paletteOpen: boolean;
  /** Hides all chrome except the map — handy for screenshots and demos. */
  presentation: boolean;
  openPanel: (panel: PanelId) => void;
  togglePanel: () => void;
  setPanelOpen: (open: boolean) => void;
  setPrintDialogOpen: (open: boolean) => void;
  setPaletteOpen: (open: boolean) => void;
  setPresentation: (on: boolean) => void;
}

export const useUiStore = create<UiState>()((set, get) => ({
  activePanel: "explore",
  panelOpen: typeof window === "undefined" || window.innerWidth >= 768,
  printDialogOpen: false,
  paletteOpen: false,
  presentation: false,
  // Clicking the active rail item collapses the panel, like VS Code's activity bar.
  openPanel: (panel) =>
    set(get().activePanel === panel && get().panelOpen ? { panelOpen: false } : { activePanel: panel, panelOpen: true }),
  togglePanel: () => set({ panelOpen: !get().panelOpen }),
  setPanelOpen: (panelOpen) => set({ panelOpen }),
  setPrintDialogOpen: (printDialogOpen) => set({ printDialogOpen }),
  setPaletteOpen: (paletteOpen) => set({ paletteOpen }),
  setPresentation: (presentation) => set({ presentation }),
}));
