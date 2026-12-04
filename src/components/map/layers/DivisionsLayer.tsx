import { LayerGroup } from "react-leaflet";
import { divisions } from "@/data/datasets";
import { createPinIcon } from "../markers";
import { PoiMarker } from "../PoiMarker";
import { PoiPopup } from "../popups/PoiPopup";

export function DivisionsLayer({ opacity }: { opacity: number }) {
  const icon = createPinIcon("division", 1.05);
  return (
    <LayerGroup>
      {divisions.map((division) => (
        <PoiMarker
          key={division.id}
          poi={division}
          icon={icon}
          opacity={opacity}
          popup={
            <PoiPopup
              poi={division}
              badge="Division HQ"
              details={[{ label: "Bangla name", value: division.banglaName }]}
            />
          }
        />
      ))}
    </LayerGroup>
  );
}
