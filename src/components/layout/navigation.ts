import { ChartColumn, Compass, Layers, PenTool, type LucideIcon } from "lucide-react";
import type { LottieName } from "@/components/ui/LottieAnimation";
import type { PanelId } from "@/store/uiStore";

export interface NavItem {
  id: PanelId;
  label: string;
  description: string;
  icon: LucideIcon;
  shortcut: string;
  art: LottieName;
}

/** Sidebar sections. Add a panel by extending this list and `panels` in SidePanel. */
export const NAV_ITEMS: NavItem[] = [
  { id: "explore", label: "Explore", description: "Search places, cities & upazilas", icon: Compass, shortcut: "1", art: "compass" },
  { id: "tools", label: "Tools", description: "Measure, draw, radius & buffer", icon: PenTool, shortcut: "2", art: "pen" },
  { id: "statistics", label: "Statistics", description: "Insights from the datasets", icon: ChartColumn, shortcut: "3", art: "chart" },
  { id: "layouts", label: "Layouts", description: "Basemaps, layers & widgets", icon: Layers, shortcut: "4", art: "layers" },
];
