import { useMemo } from "react";
import { NAV_ITEMS } from "@/components/layout/navigation";
import { useHelpStore } from "@/store/helpStore";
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
      escape: () => {
        if (useHelpStore.getState().open) useHelpStore.getState().closeHelp();
        else if (ui().printDialogOpen) ui().setPrintDialogOpen(false);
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
}
