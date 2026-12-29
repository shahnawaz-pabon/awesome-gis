import { AnimatePresence, motion } from "motion/react";
import { OVERLAYS } from "@/config/overlays";
import { DIVISION_COLORS } from "@/config/palette";
import { useDrawStore } from "@/store/drawStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";

const AREAS = new Set(["divisionAreas", "districts", "upazilas"]);
const MULTI = `linear-gradient(90deg, ${DIVISION_COLORS.Rajshahi} 33%, ${DIVISION_COLORS.Dhaka} 33% 66%, ${DIVISION_COLORS.Sylhet} 66%)`;

/** Legend of the overlays currently switched on. */
export function Legend() {
  const overlays = useMapSettingsStore((s) => s.overlays);
  const drawnCount = useDrawStore((s) => s.features.length);
  const visible = OVERLAYS.filter((o) => overlays[o.id].visible);

  if (!visible.length && !drawnCount) return null;
  return (
    <div className="glass pointer-events-auto min-w-40 rounded-2xl p-3 text-xs">
      <div className="eyebrow mb-2">Legend</div>
      <ul className="space-y-1.5">
        <AnimatePresence initial={false}>
          {visible.map((o) => (
            <motion.li
              key={o.id}
              layout
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="flex items-center gap-2"
            >
              <Swatch color={o.color} line={o.id === "rivers"} area={AREAS.has(o.id)} multi={o.id === "divisionAreas"} />
              {o.name}
            </motion.li>
          ))}
          {drawnCount > 0 && (
            <motion.li key="drawn" layout className="flex items-center gap-2">
              <span className="size-3 rounded-sm bg-accent" />
              My layers ({drawnCount})
            </motion.li>
          )}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function Swatch({ color, line, area, multi }: { color: string; line?: boolean; area?: boolean; multi?: boolean }) {
  if (multi) return <span className="size-3 rounded-sm opacity-70" style={{ background: MULTI }} />;
  if (line) return <span className="h-0.5 w-3 rounded" style={{ background: color }} />;
  if (area)
    return <span className="size-3 rounded-sm border" style={{ borderColor: color, background: `${color}33` }} />;
  return <span className="size-3 rounded-full border-2 border-white shadow" style={{ background: color }} />;
}
