import { AnimatePresence, motion } from "motion/react";
import { Loader2, LocateFixed, Map as MapIcon } from "lucide-react";
import { useLocationStore } from "@/store/locationStore";

const LABELS = { main: "My location", locating: "Locating…", here: "Main map" };

/** Switches between the user's location and the view the map opens with. */
export function LocationToggle() {
  const view = useLocationStore((s) => s.view);
  const toggle = useLocationStore((s) => s.toggle);
  const Icon = { main: LocateFixed, locating: Loader2, here: MapIcon }[view];
  return (
    <button
      type="button"
      title={LABELS[view]}
      aria-label={LABELS[view]}
      onClick={toggle}
      className="glass pointer-events-auto flex h-10 min-w-10 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium text-accent transition-all hover:shadow-glow active:scale-95"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={view}
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
        >
          <Icon size={17} className={view === "locating" ? "animate-spin" : undefined} />
          <span className="hidden xl:inline">{LABELS[view]}</span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
