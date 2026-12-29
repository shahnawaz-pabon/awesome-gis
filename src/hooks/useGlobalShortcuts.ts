import { useEffect, useMemo } from "react";
import { NAV_ITEMS } from "@/components/layout/navigation";
import { useDrawStore } from "@/store/drawStore";
import { useExperienceStore } from "@/store/experienceStore";
import { useHelpStore } from "@/store/helpStore";
import { useLocationStore } from "@/store/locationStore";
import { useThemeStore } from "@/store/themeStore";
import { useToolStore, type ToolId } from "@/store/toolStore";
import { useUiStore } from "@/store/uiStore";
import { useHotkeys } from "./useHotkeys";

const TOOL_KEYS: Record<string, ToolId> = { m: "measure", d: "draw", r: "radius", b: "buffer" };

/** App-wide keyboard shortcuts (documented in the README). */
export function useGlobalShortcuts() {
  const bindings = useMemo(() => {
    const ui = useUiStore.getState;
    const tools = useToolStore.getState;
    const map: Record<string, () => void> = {
      t: () => useThemeStore.getState().toggle(),
      p: () => ui().setPrintDialogOpen(true),
      "?": () => useHelpStore.getState().openHelp(),
      h: () => useHelpStore.getState().openHelp(),
      f: () => ui().setPresentation(!ui().presentation),
      l: () => useLocationStore.getState().toggle(),
      g: () => useExperienceStore.getState().startTour(),
      q: () => useExperienceStore.getState().startQuiz(),
      escape: () => {
        if (ui().paletteOpen) ui().setPaletteOpen(false);
        else if (useHelpStore.getState().open) useHelpStore.getState().closeHelp();
        else if (ui().printDialogOpen) ui().setPrintDialogOpen(false);
        else if (useDrawStore.getState().editingId) useDrawStore.getState().cancelEdit();
        else if (useExperienceStore.getState().mode) useExperienceStore.getState().exit();
        else if (tools().activeTool) tools().setActiveTool(null);
        else if (ui().presentation) ui().setPresentation(false);
      },
    };
    NAV_ITEMS.forEach((item) => (map[item.shortcut] = () => ui().openPanel(item.id)));
    Object.entries(TOOL_KEYS).forEach(([key, tool]) => {
      map[key] = () => {
        tools().setActiveTool(tool);
        if (ui().activePanel !== "tools" || !ui().panelOpen) ui().openPanel("tools");
      };
    });
    return map;
  }, []);

  useHotkeys(bindings);

  // Works while typing too, so it can't go through useHotkeys.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const ui = useUiStore.getState();
        ui.setPaletteOpen(!ui.paletteOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
