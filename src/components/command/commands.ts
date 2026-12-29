import { CircleHelp, Compass, Layers2, LocateFixed, Map as MapIcon, Play, Presentation, Printer, SunMoon, Trophy, type LucideIcon } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/navigation";
import { TOOLS } from "@/components/panels/tools/tools";
import { BASEMAPS } from "@/config/basemaps";
import { OVERLAYS } from "@/config/overlays";
import { useExperienceStore } from "@/store/experienceStore";
import { useHelpStore } from "@/store/helpStore";
import { useLocationStore } from "@/store/locationStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { useThemeStore } from "@/store/themeStore";
import { useToolStore } from "@/store/toolStore";
import { useUiStore } from "@/store/uiStore";

export interface Command {
  id: string;
  label: string;
  hint: string;
  icon: LucideIcon;
  run: () => void;
}

const showPanel = (panel: (typeof NAV_ITEMS)[number]["id"]) => useUiStore.setState({ activePanel: panel, panelOpen: true });

/** Everything the command palette can do besides finding places. */
export const COMMANDS: Command[] = [
  { id: "tour", label: "Start the guided tour", hint: "G", icon: Play, run: () => useExperienceStore.getState().startTour() },
  { id: "quiz", label: "Play the district quiz", hint: "Q", icon: Trophy, run: () => useExperienceStore.getState().startQuiz() },
  ...TOOLS.map((t) => ({
    id: `tool-${t.id}`,
    label: `${t.name} tool`,
    hint: t.shortcut,
    icon: t.icon,
    run: () => {
      showPanel("tools");
      if (useToolStore.getState().activeTool !== t.id) useToolStore.getState().setActiveTool(t.id);
    },
  })),
  ...NAV_ITEMS.map((n) => ({ id: `panel-${n.id}`, label: `Open ${n.label}`, hint: n.shortcut, icon: n.icon, run: () => showPanel(n.id) })),
  { id: "theme", label: "Switch light / dark theme", hint: "T", icon: SunMoon, run: () => useThemeStore.getState().toggle() },
  { id: "print", label: "Print or export the map", hint: "P", icon: Printer, run: () => useUiStore.getState().setPrintDialogOpen(true) },
  { id: "present", label: "Presentation mode", hint: "F", icon: Presentation, run: () => useUiStore.getState().setPresentation(true) },
  { id: "help", label: "Open the user guide", hint: "?", icon: CircleHelp, run: () => useHelpStore.getState().openHelp() },
  { id: "reset", label: "Reset the map view", hint: "", icon: Compass, run: () => useLocationStore.getState().showMain() },
  { id: "locate", label: "Switch between my location and the main map", hint: "L", icon: LocateFixed, run: () => useLocationStore.getState().toggle() },
  ...OVERLAYS.map((o) => ({
    id: `layer-${o.id}`,
    label: `Show or hide ${o.name}`,
    hint: "Layer",
    icon: Layers2,
    run: () => useMapSettingsStore.getState().toggleOverlay(o.id),
  })),
  ...BASEMAPS.map((b) => ({
    id: `basemap-${b.id}`,
    label: `${b.name} basemap`,
    hint: "Basemap",
    icon: MapIcon,
    run: () => useMapSettingsStore.getState().setBasemap(b.id),
  })),
];
