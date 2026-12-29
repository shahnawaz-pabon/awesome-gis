import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useDrawStore } from "@/store/drawStore";
import { toast } from "@/store/toastStore";
import type { DrawShape } from "@/types/geo";

const hints: Record<DrawShape, string> = {
  Polygon: "Drag a point to reshape. Right-click a point to remove it.",
  Rectangle: "Drag a corner to reshape. Right-click a point to remove it.",
  Line: "Drag a point to reshape. Right-click a point to remove it.",
  Circle: "Drag the centre to move it, or the edge point to resize.",
  Marker: "Drag the marker to move it.",
};

/** Save / cancel controls shown while a drawn shape is being edited. */
export function EditBar() {
  const feature = useDrawStore((s) => s.features.find((f) => f.properties.id === s.editingId));
  const changed = useDrawStore((s) => Boolean(s.draft));
  const { commitEdit, cancelEdit } = useDrawStore.getState();

  return (
    <AnimatePresence>
      {feature && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="glass pointer-events-auto flex flex-wrap items-center gap-3 rounded-3xl py-2 pr-2 pl-4 text-xs"
        >
          <span className="min-w-0 flex-1">
            <b className="block text-sm">Editing {feature.properties.name}</b>
            <span className="text-muted">{hints[feature.properties.shape]}</span>
          </span>
          <span className="flex gap-1.5">
            <Button size="sm" variant="ghost" icon={<X size={14} />} onClick={cancelEdit}>
              Cancel
            </Button>
            <Button
              size="sm"
              variant="primary"
              icon={<Check size={14} />}
              disabled={!changed}
              onClick={() => {
                commitEdit();
                toast("Shape updated");
              }}
            >
              Save
            </Button>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
