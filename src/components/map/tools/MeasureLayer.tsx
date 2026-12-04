import { Fragment, useMemo } from "react";
import { Marker, Polyline, Tooltip } from "react-leaflet";
import { TOOL_COLORS } from "@/config/palette";
import { useRouteSync } from "@/hooks/useRouteSync";
import { distanceKm, pathLengthKm } from "@/lib/geo";
import { formatDistance } from "@/lib/format";
import { useRouteStore } from "@/store/routeStore";
import { useToolStore } from "@/store/toolStore";
import type { LatLngTuple } from "@/types/geo";
import { createDotIcon } from "../markers";

const midpoint = (a: LatLngTuple, b: LatLngTuple): LatLngTuple => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/**
 * Measure overlay. In road mode the OSRM route is drawn solid with the
 * straight line faint underneath; otherwise only the dashed straight line.
 */
export function MeasureLayer() {
  useRouteSync();
  const points = useToolStore((s) => s.measurePoints);
  const mode = useToolStore((s) => s.measureMode);
  const route = useRouteStore((s) => s.route);
  const positions = useMemo(() => points.map((p) => p.position), [points]);
  const startIcon = useMemo(() => createDotIcon(TOOL_COLORS.buffer, true), []);
  const vertexIcon = useMemo(() => createDotIcon(TOOL_COLORS.measure), []);

  if (!points.length) return null;
  const road = mode === "road" ? route : null;
  const total = road ? road.distanceKm : pathLengthKm(positions);
  const legKm = (i: number) => road?.legs[i]?.distanceKm ?? distanceKm(positions[i], positions[i + 1]);

  return (
    <>
      {positions.length > 1 && (
        <Polyline
          positions={positions}
          interactive={false}
          pathOptions={
            road
              ? { color: TOOL_COLORS.measure, weight: 2, dashArray: "4 6", opacity: 0.45 }
              : { color: TOOL_COLORS.measure, weight: 3.5, dashArray: "8 8" }
          }
        />
      )}
      {road && (
        <>
          <Polyline positions={road.path} interactive={false} pathOptions={{ color: "#fff", weight: 8, opacity: 0.85 }} />
          <Polyline positions={road.path} interactive={false} pathOptions={{ color: TOOL_COLORS.route, weight: 4.5 }} />
        </>
      )}
      {positions.length > 2 &&
        positions.slice(1).map((p, i) => (
          <Fragment key={`seg-${i}`}>
            <Marker position={midpoint(positions[i], p)} opacity={0} interactive={false} icon={vertexIcon}>
              <Tooltip permanent direction="center" className="measure-label">
                {formatDistance(legKm(i))}
              </Tooltip>
            </Marker>
          </Fragment>
        ))}
      {points.map((p, i) => {
        const isLast = i === points.length - 1;
        return (
          <Marker key={`pt-${i}`} position={p.position} icon={i === 0 ? startIcon : vertexIcon} interactive={false}>
            {(p.label || (isLast && i > 0)) && (
              <Tooltip permanent direction="top" offset={[0, -10]} className="measure-label">
                {p.label && <span>{p.label}</span>}
                {p.label && isLast && i > 0 && " · "}
                {isLast && i > 0 && <b>{formatDistance(total)}</b>}
              </Tooltip>
            )}
          </Marker>
        );
      })}
    </>
  );
}
