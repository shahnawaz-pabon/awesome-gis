import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { CoordinatesBar } from "@/components/map/controls/CoordinatesBar";
import { Legend } from "@/components/map/controls/Legend";
import { MapControls } from "@/components/map/controls/MapControls";
import { MiniMap } from "@/components/map/controls/MiniMap";
import { ToolHint } from "@/components/map/controls/ToolHint";
import { MapView } from "@/components/map/MapView";
import { PrintFooter, PrintHeader } from "@/components/print/PrintSheet";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { useUiStore } from "@/store/uiStore";

/** The map plus its floating chrome. Also the element captured for print/PNG. */
export function MapStage() {
  const widgets = useMapSettingsStore((s) => s.widgets);
  const presentation = useUiStore((s) => s.presentation);
  const setPresentation = useUiStore((s) => s.setPresentation);

  return (
    <main className="map-stage relative min-w-0 flex-1 overflow-hidden">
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
            <div className="absolute inset-x-0 top-4 flex justify-center px-16">
              <ToolHint />
            </div>
            <div className="absolute top-4 right-4">
              <MapControls />
            </div>
            <div className="absolute bottom-10 left-4 flex flex-col items-start gap-3">
              {widgets.legend && <Legend />}
            </div>
            <div className="absolute right-4 bottom-8 hidden flex-col items-end gap-3 sm:flex">
              {widgets.minimap && <MiniMap />}
            </div>
            {widgets.coordinates && (
              <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 md:block">
                <CoordinatesBar />
              </div>
            )}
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
