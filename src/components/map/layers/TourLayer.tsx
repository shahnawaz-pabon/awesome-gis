import { useEffect, useMemo } from "react";
import { Marker, Polyline, useMap } from "react-leaflet";
import { OVERLAY_COLORS } from "@/config/palette";
import { TOUR_STOPS } from "@/data/tour";
import { useExperienceStore } from "@/store/experienceStore";
import { createDotIcon } from "../markers";

const path = TOUR_STOPS.map((s) => s.position);

/** Flies to the current stop and shows the itinerary as a dashed line. */
export function TourLayer() {
  const map = useMap();
  const stop = TOUR_STOPS[useExperienceStore((s) => s.stop)];
  const icon = useMemo(() => createDotIcon(OVERLAY_COLORS.places, true), []);

  useEffect(() => {
    // Aim below the stop, so its marker ends up above the tour card.
    const { x, y } = map.getSize();
    const target = map.project(stop.position, stop.zoom).add([0, y * (x < 640 ? 0.28 : 0.18)]);
    map.flyTo(map.unproject(target, stop.zoom), stop.zoom, { duration: 3 });
  }, [map, stop]);

  return (
    <>
      <Polyline positions={path} interactive={false} pathOptions={{ color: "#fff", weight: 2.5, dashArray: "2 9", opacity: 0.85 }} />
      <Marker position={stop.position} icon={icon} interactive={false} />
    </>
  );
}
