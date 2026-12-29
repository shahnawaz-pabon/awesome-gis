import { overlayColor } from "@/config/overlays";
import { districtName } from "@/lib/admin";
import { formatArea } from "@/lib/format";
import { featureMetrics } from "@/lib/geo";
import { useDataStore } from "@/store/dataStore";
import { areaPopup } from "../popups/areaPopup";
import { BoundaryLayer } from "./BoundaryLayer";

const color = overlayColor("districts");

/** The 64 districts (zilas), dissolved from the upazila dataset. */
export function DistrictsLayer({ opacity }: { opacity: number }) {
  const data = useDataStore((s) => s.districts);
  const upazilas = useDataStore((s) => s.upazilas);
  if (!data) return null;
  return (
    <BoundaryLayer
      id="districts"
      data={data}
      opacity={opacity}
      name={(p) => p.district}
      style={() => ({ color, weight: 1.3, opacity: Math.min(1, opacity + 0.1), fillColor: color, fillOpacity: opacity * 0.08 })}
      popup={(f) => {
        const { district, division } = f.properties;
        const count = upazilas?.features.filter((u) => districtName(u.properties) === district).length ?? 0;
        return areaPopup("District", district, `${division} division`, [
          ["Area", formatArea(featureMetrics(f).area)],
          ["Upazilas", String(count)],
        ]);
      }}
    />
  );
}
