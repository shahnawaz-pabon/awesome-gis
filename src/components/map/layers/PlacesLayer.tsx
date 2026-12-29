import { LayerGroup } from "react-leaflet";
import { places } from "@/data/datasets";
import { createPinIcon } from "../markers";
import { PoiMarker } from "../PoiMarker";
import { PoiPopup } from "../popups/PoiPopup";

export function PlacesLayer({ opacity }: { opacity: number }) {
  const icon = createPinIcon("place", 1.1);
  return (
    <LayerGroup>
      {places.map((place) => (
        <PoiMarker
          key={place.id}
          poi={place}
          icon={icon}
          opacity={opacity}
          popup={
            <PoiPopup
              poi={place}
              badge={place.category}
              picture={place.picture}
              credit={place.credit}
              description={place.description}
              link={place.link}
            />
          }
        />
      ))}
    </LayerGroup>
  );
}
