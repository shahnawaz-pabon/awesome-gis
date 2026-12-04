import { Crosshair } from "lucide-react";
import { formatCoord } from "@/lib/format";
import { useMapStore } from "@/store/mapStore";

/** Live cursor coordinates and zoom level. */
export function CoordinatesBar() {
  const cursor = useMapStore((s) => s.cursor);
  const zoom = useMapStore((s) => s.zoom);
  return (
    <div className="glass no-print pointer-events-auto flex items-center gap-3 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-muted">
      <Crosshair size={12} className="text-accent" />
      <span className="w-[200px] text-fg tabular-nums">
        {cursor ? `${formatCoord(cursor[0], "lat")}  ${formatCoord(cursor[1], "lng")}` : "Move over the map"}
      </span>
      <span className="h-3 w-px bg-line" />
      <span>z{zoom}</span>
    </div>
  );
}
