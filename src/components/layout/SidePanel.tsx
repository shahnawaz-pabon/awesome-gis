import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { ComponentType } from "react";
import { ExplorePanel } from "@/components/panels/explore/ExplorePanel";
import { LayoutsPanel } from "@/components/panels/layouts/LayoutsPanel";
import { StatisticsPanel } from "@/components/panels/statistics/StatisticsPanel";
import { ToolsPanel } from "@/components/panels/tools/ToolsPanel";
import { LottieAnimation } from "@/components/ui/LottieAnimation";
import { IconButton } from "@/components/ui/IconButton";
import { useUiStore, type PanelId } from "@/store/uiStore";
import { NAV_ITEMS } from "./navigation";

const panels: Record<PanelId, ComponentType> = {
  explore: ExplorePanel,
  tools: ToolsPanel,
  statistics: StatisticsPanel,
  layouts: LayoutsPanel,
};

/** Collapsible content panel next to the rail; overlays the map on small screens. */
export function SidePanel() {
  const activePanel = useUiStore((s) => s.activePanel);
  const panelOpen = useUiStore((s) => s.panelOpen);
  const setPanelOpen = useUiStore((s) => s.setPanelOpen);
  const nav = NAV_ITEMS.find((n) => n.id === activePanel)!;
  const Panel = panels[activePanel];

  return (
    <AnimatePresence initial={false}>
      {panelOpen && (
        <motion.aside
          key="panel"
          initial={{ width: 0, marginRight: 0, opacity: 0 }}
          animate={{ width: "var(--panel-width)", marginRight: 12, opacity: 1 }}
          exit={{ width: 0, marginRight: 0, opacity: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="glass no-print absolute inset-y-0 left-0 z-[1050] shrink-0 overflow-hidden rounded-[22px] [--panel-width:min(372px,calc(100vw-1.5rem))] md:relative"
        >
          <div className="flex h-full w-[var(--panel-width)] flex-col">
            <header className="flex items-start justify-between gap-2 px-5 pt-3 pb-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={nav.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <LottieAnimation name={nav.art} className="size-18 shrink-0" />
                  <div>
                  <h2 className="text-2xl font-bold tracking-tight">{nav.label}</h2>
                  <p className="text-xs text-muted">{nav.description}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              <IconButton label="Close panel" size="sm" onClick={() => setPanelOpen(false)}>
                <X size={16} />
              </IconButton>
            </header>
            <div className="scrollbar-thin flex-1 overflow-y-auto px-5 pb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePanel}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Panel />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
