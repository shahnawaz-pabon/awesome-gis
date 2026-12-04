import { TOOL_COLORS } from "@/config/palette";
import L from "leaflet";
import { CircleMarker, GeoJSON } from "react-leaflet";
import { useBufferAnalysis } from "@/hooks/useBufferAnalysis";
import { poiColor } from "../markers";

const BUFFER_COLOR = TOOL_COLORS.buffer;

/** Buffer polygon and its source geometry. */
export function BufferLayer() {
  const result = useBufferAnalysis();
  if (!result) return null;

  return (
    <>
      <GeoJSON
        key={result.key}
        data={result.area}
        interactive={false}
        style={{ color: BUFFER_COLOR, weight: 2, dashArray: "4 6", fillColor: BUFFER_COLOR, fillOpacity: 0.18 }}
      />
      <GeoJSON
        key={`src-${result.key}`}
        data={result.source}
        interactive={false}
        style={{ color: BUFFER_COLOR, weight: 4 }}
        pointToLayer={(_, latlng) => L.circleMarker(latlng, { radius: 7, color: "#fff", weight: 3, fillColor: BUFFER_COLOR, fillOpacity: 1 })}
      />
      {result.pois.map((poi) => (
        <CircleMarker
          key={poi.id}
          center={poi.position}
          radius={20}
          interactive={false}
          pathOptions={{ color: poiColor(poi.kind), weight: 2, fillOpacity: 0.12 }}
        />
      ))}
    </>
  );
}
