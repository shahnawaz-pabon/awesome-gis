import { poiColor } from "@/components/map/markers";
import { PoiIcon } from "@/components/map/PoiIcon";
import { formatDistance } from "@/lib/format";
import { useMapStore } from "@/store/mapStore";
import type { Poi } from "@/types/geo";

interface ResultListProps {
  items: { poi: Poi; distanceKm?: number }[];
  max?: number;
}

/** Compact clickable list of POIs, shared by radius and buffer results. */
export function ResultList({ items, max = 12 }: ResultListProps) {
  const flyTo = useMapStore((s) => s.flyTo);
  const shown = items.slice(0, max);
  return (
    <ul className="space-y-0.5">
      {shown.map(({ poi, distanceKm }) => (
        <li key={poi.id}>
          <button
            type="button"
            onClick={() => flyTo(poi.position, 12)}
            className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs transition-colors hover:bg-surface-2"
          >
            <span style={{ color: poiColor(poi.kind) }}>
              <PoiIcon kind={poi.kind} size={13} />
            </span>
            <span className="flex-1 truncate font-medium">{poi.name}</span>
            {distanceKm !== undefined && <span className="font-mono text-[11px] text-muted">{formatDistance(distanceKm)}</span>}
          </button>
        </li>
      ))}
      {items.length > max && <li className="px-2 pt-1 text-[11px] text-muted">+ {items.length - max} more</li>}
    </ul>
  );
}
