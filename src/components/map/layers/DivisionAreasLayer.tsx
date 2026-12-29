import { DIVISION_COLORS, NEUTRAL } from "@/config/palette";
import { formatArea } from "@/lib/format";
import { featureMetrics } from "@/lib/geo";
import { useDataStore } from "@/store/dataStore";
import { areaPopup } from "../popups/areaPopup";
import { BoundaryLayer } from "./BoundaryLayer";

/** The 8 divisions, each in its own hue. */
export function DivisionAreasLayer({ opacity }: { opacity: number }) {
  const data = useDataStore((s) => s.divisionAreas);
  const districts = useDataStore((s) => s.districts);
  if (!data) return null;
  return (
    <BoundaryLayer
      id="divisionAreas"
      data={data}
      opacity={opacity}
      name={(p) => p.division}
      style={(p) => {
        const color = DIVISION_COLORS[p.division] ?? NEUTRAL;
        return { color, weight: 1.6, opacity, fillColor: color, fillOpacity: opacity * 0.26 };
      }}
      popup={(f) => {
        const { division } = f.properties;
        const count = districts?.features.filter((d) => d.properties.division === division).length ?? 0;
        return areaPopup("Division", division, "", [
          ["Area", formatArea(featureMetrics(f).area)],
          ["Districts", String(count)],
        ]);
      }}
    />
  );
}
