import { useMemo } from "react";
import { Circle, Marker, Popup, useMapEvents } from "react-leaflet";
import { LOCATION_COLOR } from "@/config/palette";
import { formatCoord, formatDistance } from "@/lib/format";
import { useLocationStore } from "@/store/locationStore";
import { createDotIcon } from "../markers";

/** Feeds Leaflet's location events into locationStore and marks the user's position. */
export function LocationLayer() {
  const { position, accuracy, found, failed } = useLocationStore();
  const icon = useMemo(() => createDotIcon(LOCATION_COLOR, true), []);

  useMapEvents({
    locationfound: (e) => found([e.latlng.lat, e.latlng.lng], e.accuracy),
    locationerror: (e) => failed(e.message),
  });

  if (!position) return null;
  return (
    <>
      <Circle
        center={position}
        radius={accuracy}
        interactive={false}
        pathOptions={{ color: LOCATION_COLOR, weight: 1, fillOpacity: 0.12 }}
      />
      <Marker position={position} icon={icon}>
        <Popup>
          <div className="space-y-1 p-3 text-xs text-fg">
            <div className="text-sm font-semibold">You are here</div>
            <div className="font-mono">
              {formatCoord(position[0], "lat")}, {formatCoord(position[1], "lng")}
            </div>
            <div className="text-muted">Accuracy ± {formatDistance(accuracy / 1000)}</div>
          </div>
        </Popup>
      </Marker>
    </>
  );
}
