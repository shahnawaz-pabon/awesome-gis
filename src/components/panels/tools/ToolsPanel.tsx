import { AnimatePresence, motion } from "motion/react";
import { Printer } from "lucide-react";
import type { ComponentType } from "react";
import { HowTo } from "@/components/help/HowTo";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/cn";
import { useToolStore, type ToolId } from "@/store/toolStore";
import { useUiStore } from "@/store/uiStore";
import { BufferPanel } from "./BufferPanel";
import { DrawPanel } from "./DrawPanel";
import { MeasurePanel } from "./MeasurePanel";
import { RadiusPanel } from "./RadiusPanel";
import { TOOLS } from "./tools";

const toolPanels: Record<ToolId, ComponentType> = {
  measure: MeasurePanel,
  draw: DrawPanel,
  radius: RadiusPanel,
  buffer: BufferPanel,
};

export function ToolsPanel() {
  const activeTool = useToolStore((s) => s.activeTool);
  const setActiveTool = useToolStore((s) => s.setActiveTool);
  const openPrint = useUiStore((s) => s.setPrintDialogOpen);
  const ActivePanel = activeTool ? toolPanels[activeTool] : null;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2.5">
        {TOOLS.map((tool) => {
          const active = activeTool === tool.id;
          return (
            <motion.button
              key={tool.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveTool(tool.id)}
              aria-pressed={active}
              className={cn(
                "group relative overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300",
                active ? "border-transparent shadow-lg" : "border-line bg-surface-2/40 hover:border-fg/20 hover:bg-surface-2"
              )}
              style={active ? { background: tool.color } : undefined}
            >
              <span
                className={cn("mb-2 grid size-9 place-items-center rounded-xl transition-transform group-hover:scale-110", active && "bg-white/20 text-white")}
                style={active ? undefined : { color: tool.color, background: `color-mix(in oklab, ${tool.color} 14%, transparent)` }}
              >
                <tool.icon size={18} />
              </span>
              <span className={cn("block text-sm font-semibold", active && "text-white")}>{tool.name}</span>
              <span className={cn("block text-[11px]", active ? "text-white/80" : "text-muted")}>{tool.description}</span>
              <span className={cn("absolute top-2.5 right-2.5 font-mono text-[10px]", active ? "text-white/70" : "text-muted/70")}>
                {tool.shortcut}
              </span>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => openPrint(true)}
        className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface-2/40 p-3 text-left transition-colors hover:bg-surface-2"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-accent/12 text-accent">
          <Printer size={18} />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-semibold">Print & export</span>
          <span className="block text-[11px] text-muted">A4 layout, PNG snapshot</span>
        </span>
        <span className="font-mono text-[10px] text-muted/70">P</span>
      </button>

      <AnimatePresence mode="wait">
        {ActivePanel ? (
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="space-y-4">
              <HowTo topic={activeTool!} />
              <ActivePanel />
            </div>
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <EmptyState title="Pick a tool to begin" description="Results show up here as you interact with the map." />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
