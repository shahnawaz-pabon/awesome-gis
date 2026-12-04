import { AnimatePresence, motion } from "motion/react";
import { useUiStore } from "@/store/uiStore";
import { MapStage } from "./MapStage";
import { SidePanel } from "./SidePanel";
import { Sidebar } from "./Sidebar";

/** Top-level layout: activity rail | content panel | map. */
export function AppShell() {
  const presentation = useUiStore((s) => s.presentation);
  return (
    <div className="print-area fixed inset-0 flex">
      <AnimatePresence initial={false}>
        {!presentation && (
          <motion.div
            className="relative flex"
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -80, opacity: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          >
            <Sidebar />
            <SidePanel />
          </motion.div>
        )}
      </AnimatePresence>
      <MapStage />
    </div>
  );
}
