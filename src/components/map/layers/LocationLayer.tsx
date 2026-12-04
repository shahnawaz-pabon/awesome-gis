import { LOCATION_COLOR } from "@/config/palette";
import { useMemo, useState } from "react";
import { Circle, Marker, Popup, useMapEvents } from "react-leaflet";
import { formatCoord, formatDistance } from "@/lib/format";
import { toast } from "@/store/toastStore";
import type { LatLngTuple } from "@/types/geo";
import { createDotIcon } from "../markers";

/** Shows the user's position after map.locate() succeeds (triggered from MapControls). */
export function LocationLayer() {
  const [location, setLocation] = useState<{ position: LatLngTuple; accuracy: number } | null>(null);
  const icon = useMemo(() => createDotIcon(LOCATION_COLOR, true), []);

  useMapEvents({
    locationfound: (e) => setLocation({ position: [e.latlng.lat, e.latlng.lng], accuracy: e.accuracy }),
    locationerror: (e) => toast(`Couldn't get your location: ${e.message}`, "error"),
  });

  if (!location) return null;
  return (
    <>
      <Circle
        center={location.position}
        radius={location.accuracy}
        interactive={false}
        pathOptions={{ color: LOCATION_COLOR, weight: 1, fillOpacity: 0.12 }}
      />
      <Marker position={location.position} icon={icon}>
        <Popup>
          <div className="space-y-1 p-3 text-xs text-fg">
            <div className="text-sm font-semibold">You are here</div>
            <div className="font-mono">
              {formatCoord(location.position[0], "lat")}, {formatCoord(location.position[1], "lng")}
            </div>
            <div className="text-muted">Accuracy ± {formatDistance(location.accuracy / 1000)}</div>
          </div>
        </Popup>
      </Marker>
    </>
  );
}
