import { PenTool, Radius, Ruler, SquareDashed, type LucideIcon } from "lucide-react";
import { TOOL_COLORS } from "@/config/palette";
import type { ToolId } from "@/store/toolStore";

export interface ToolMeta {
  id: ToolId;
  name: string;
  description: string;
  icon: LucideIcon;
  shortcut: string;
  color: string;
}

export const TOOLS: ToolMeta[] = [
  { id: "measure", name: "Measure", description: "Road & straight distances", icon: Ruler, shortcut: "M", color: TOOL_COLORS.measure },
  { id: "draw", name: "Draw", description: "Custom shapes & layers", icon: PenTool, shortcut: "D", color: TOOL_COLORS.draw },
  { id: "radius", name: "Radius", description: "What's within reach", icon: Radius, shortcut: "R", color: TOOL_COLORS.radius },
  { id: "buffer", name: "Buffer", description: "Zones around features", icon: SquareDashed, shortcut: "B", color: TOOL_COLORS.buffer },
];
