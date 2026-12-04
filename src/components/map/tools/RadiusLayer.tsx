import { TOOL_COLORS } from "@/config/palette";
import { useMemo } from "react";
import { Circle, CircleMarker, Marker, Tooltip } from "react-leaflet";
import { useRadiusAnalysis } from "@/hooks/useRadiusAnalysis";
import { formatDistance } from "@/lib/format";
import { createDotIcon, poiColor } from "../markers";

/** Search circle plus highlighted hits. */
export function RadiusLayer() {
  const result = useRadiusAnalysis();
  const centerIcon = useMemo(() => createDotIcon(TOOL_COLORS.radius, true), []);
  if (!result) return null;

  return (
    <>
      <Circle
        center={result.center.position}
        radius={result.radiusKm * 1000}
        pathOptions={{ color: TOOL_COLORS.radius, weight: 2, dashArray: "6 6", fillColor: TOOL_COLORS.radius, fillOpacity: 0.08 }}
        interactive={false}
      />
      {result.upazilas.map(({ poi }) => (
        <CircleMarker
          key={poi.id}
          center={poi.position}
          radius={3}
          interactive={false}
          pathOptions={{ color: poiColor("upazila"), weight: 1, fillOpacity: 0.8 }}
        />
      ))}
      {result.pois.map(({ poi, distanceKm }) => (
        <CircleMarker
          key={poi.id}
          center={poi.position}
          radius={20}
          interactive={false}
          pathOptions={{ color: poiColor(poi.kind), weight: 2, fillOpacity: 0.12 }}
        >
          <Tooltip direction="bottom" offset={[0, 14]} className="measure-label">
            {formatDistance(distanceKm)}
          </Tooltip>
        </CircleMarker>
      ))}
      <Marker position={result.center.position} icon={centerIcon} interactive={false}>
        <Tooltip permanent direction="top" offset={[0, -10]} className="measure-label">
          {result.center.label ?? "Centre"} · r = {formatDistance(result.radiusKm)}
        </Tooltip>
      </Marker>
    </>
  );
}
