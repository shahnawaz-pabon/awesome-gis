import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { Kbd } from "@/components/ui/Kbd";
import { useDrawStore } from "@/store/drawStore";
import { useToolStore, type ToolId } from "@/store/toolStore";

const hints: Record<ToolId, string> = {
  measure: "Click two or more places. Distance follows the roads",
  radius: "Click the map or a marker to set the search centre",
  buffer: "Click a point, river or drawn shape to buffer",
  draw: "Pick a shape in the Tools panel, then draw on the map",
};

/** Floating banner explaining the active tool. */
export function ToolHint() {
  const activeTool = useToolStore((s) => s.activeTool);
  const editing = useDrawStore((s) => s.editingId !== null);
  const setActiveTool = useToolStore((s) => s.setActiveTool);

  return (
    <AnimatePresence>
      {activeTool && !editing && (
        <motion.div
          key={activeTool}
          initial={{ opacity: 0, y: -16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.95 }}
          transition={{ type: "spring", bounce: 0.3, duration: 0.45 }}
          className="glass no-print pointer-events-auto flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-4 text-xs"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          <span className="font-medium">{hints[activeTool]}</span>
          <span className="hidden items-center gap-1 text-muted sm:flex">
            <Kbd>Esc</Kbd> to exit
          </span>
          <button
            type="button"
            aria-label="Exit tool"
            onClick={() => setActiveTool(null)}
            className="grid size-7 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
