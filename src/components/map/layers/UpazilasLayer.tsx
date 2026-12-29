import { overlayColor } from "@/config/overlays";
import { districtName, divisionName } from "@/lib/admin";
import { formatArea } from "@/lib/format";
import { featureMetrics } from "@/lib/geo";
import { useDataStore } from "@/store/dataStore";
import { areaPopup } from "../popups/areaPopup";
import { BoundaryLayer } from "./BoundaryLayer";

const color = overlayColor("upazilas");

/** Upazila (sub-district) polygons. */
export function UpazilasLayer({ opacity }: { opacity: number }) {
  const data = useDataStore((s) => s.upazilas);
  if (!data) return null;
  return (
    <BoundaryLayer
      id="upazilas"
      data={data}
      opacity={opacity}
      name={(p) => p.NAME_4}
      style={() => ({ color, weight: 0.8, opacity: Math.min(1, opacity + 0.2), fillColor: color, fillOpacity: opacity * 0.18 })}
      popup={(f) =>
        areaPopup("Upazila", f.properties.NAME_4, `${districtName(f.properties)} district, ${divisionName(f.properties)}`, [
          ["Area", formatArea(featureMetrics(f).area)],
        ])
      }
    />
  );
}
