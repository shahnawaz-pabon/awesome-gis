import { motion } from "motion/react";
import { Check } from "lucide-react";
import { BASEMAPS, resolveBasemap, tileUrl } from "@/config/basemaps";
import { DEFAULT_CENTER } from "@/config/map";
import { useIsDark } from "@/hooks/useIsDark";
import { latLngToTile } from "@/lib/geo";
import { cn } from "@/lib/cn";
import { useMapSettingsStore } from "@/store/mapSettingsStore";

const PREVIEW_ZOOM = 6;
const previewTile = latLngToTile(DEFAULT_CENTER, PREVIEW_ZOOM);

/** Thumbnail grid of basemaps, each previewing the actual tile over Bangladesh. */
export function BasemapGallery() {
  const current = useMapSettingsStore((s) => s.basemap);
  const setBasemap = useMapSettingsStore((s) => s.setBasemap);
  const isDark = useIsDark();

  return (
    <div className="grid grid-cols-3 gap-2">
      {BASEMAPS.map((b) => {
        const active = b.id === current;
        const preview = tileUrl(resolveBasemap(b.id, isDark), PREVIEW_ZOOM, previewTile.x, previewTile.y);
        return (
          <motion.button
            key={b.id}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setBasemap(b.id)}
            title={b.description}
            className="group text-left"
          >
            <span
              className={cn(
                "relative block aspect-square overflow-hidden rounded-xl border-2 bg-surface-2 transition-all",
                active ? "border-accent shadow-lg shadow-accent/25" : "border-transparent group-hover:border-line"
              )}
            >
              <span className={cn("absolute inset-0 bg-cover bg-center", `tiles-${b.id}`)} style={{ backgroundImage: `url("${preview}")` }} />
              {active && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 grid size-5 place-items-center rounded-full bg-accent text-white"
                >
                  <Check size={12} strokeWidth={3} />
                </motion.span>
              )}
            </span>
            <span className={cn("mt-1 block truncate text-[11px] font-medium", active ? "text-accent" : "text-muted")}>
              {b.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
