import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { QuizCard } from "@/components/experience/QuizCard";
import { TourCard } from "@/components/experience/TourCard";
import { CoordinatesBar } from "@/components/map/controls/CoordinatesBar";
import { EditBar } from "@/components/map/controls/EditBar";
import { Legend } from "@/components/map/controls/Legend";
import { LocationToggle } from "@/components/map/controls/LocationToggle";
import { MapControls } from "@/components/map/controls/MapControls";
import { MiniMap } from "@/components/map/controls/MiniMap";
import { ToolHint } from "@/components/map/controls/ToolHint";
import { MapView } from "@/components/map/MapView";
import { PrintFooter, PrintHeader } from "@/components/print/PrintSheet";
import { cn } from "@/lib/cn";
import { useExperienceStore } from "@/store/experienceStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { useUiStore } from "@/store/uiStore";

/** The map plus its floating chrome. Also the element captured for print/PNG. */
export function MapStage() {
  const widgets = useMapSettingsStore((s) => s.widgets);
  const mode = useExperienceStore((s) => s.mode);
  const presentation = useUiStore((s) => s.presentation);
  const setPresentation = useUiStore((s) => s.setPresentation);

  return (
    <main
      className={cn(
        "map-stage relative isolate min-w-0 flex-1 overflow-hidden",
        !presentation && "rounded-[22px] border border-line shadow-float"
      )}
    >
      <PrintHeader />
      <div className="map-wrap absolute inset-0">
        <MapView />
      </div>
      <PrintFooter />

      <AnimatePresence>
        {!presentation && (
          <motion.div
            className="no-print pointer-events-none absolute inset-0 z-[1000]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-x-0 top-4 flex flex-col items-center gap-2 px-16">
              <ToolHint />
              <EditBar />
            </div>
            {!mode && (
              <div className="absolute top-4 left-4">
                <LocationToggle />
              </div>
            )}
            <div className="absolute top-4 right-4">
              <MapControls />
            </div>
            <div className="absolute bottom-10 left-4 flex flex-col items-start gap-3">
              {widgets.legend && !mode && <Legend />}
            </div>
            <div className="absolute right-4 bottom-8 hidden flex-col items-end gap-3 sm:flex">
              {widgets.minimap && !mode && <MiniMap />}
            </div>
            {widgets.coordinates && !mode && (
              <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 md:block">
                <CoordinatesBar />
              </div>
            )}
            <AnimatePresence>
              {mode === "tour" && (
                <div key="tour" className="absolute inset-x-0 bottom-8 flex justify-center px-3">
                  <TourCard />
                </div>
              )}
              {mode === "quiz" && (
                <div key="quiz" className="absolute inset-x-0 top-4 flex pr-16 pl-4">
                  <QuizCard />
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {presentation && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={() => setPresentation(false)}
            className="glass no-print absolute top-4 right-4 z-[1000] flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
          >
            <X size={14} /> Exit presentation
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}
