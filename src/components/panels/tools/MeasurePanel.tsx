import { Bike, Car, Copy, Footprints, Loader2, Route as RouteIcon, Ruler, Trash2, TriangleAlert, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { bearingDeg, compassLabel, distanceKm, pathLengthKm } from "@/lib/geo";
import { formatDistance, formatDuration } from "@/lib/format";
import type { RouteProfile } from "@/lib/routing";
import { useRouteStore } from "@/store/routeStore";
import { toast } from "@/store/toastStore";
import { useToolStore, type MeasureMode } from "@/store/toolStore";
import { MetricGrid } from "./MetricGrid";

const MODE_OPTIONS = [
  { value: "road" as MeasureMode, label: "By road", icon: <RouteIcon size={13} /> },
  { value: "straight" as MeasureMode, label: "Straight line", icon: <Ruler size={13} /> },
];

const PROFILE_OPTIONS = [
  { value: "car" as RouteProfile, label: "Car", icon: <Car size={13} /> },
  { value: "bike" as RouteProfile, label: "Bike", icon: <Bike size={13} /> },
  { value: "foot" as RouteProfile, label: "Walk", icon: <Footprints size={13} /> },
];

function MeasureOptions() {
  const mode = useToolStore((s) => s.measureMode);
  const profile = useToolStore((s) => s.routeProfile);
  const setMode = useToolStore((s) => s.setMeasureMode);
  const setProfile = useToolStore((s) => s.setRouteProfile);
  return (
    <div className="space-y-2">
      <SegmentedControl value={mode} options={MODE_OPTIONS} onChange={setMode} />
      {mode === "road" && <SegmentedControl value={profile} options={PROFILE_OPTIONS} onChange={setProfile} />}
    </div>
  );
}

function RouteStatusNote() {
  const status = useRouteStore((s) => s.status);
  const error = useRouteStore((s) => s.error);
  if (status === "loading")
    return (
      <p className="flex items-center gap-2 text-xs text-muted">
        <Loader2 size={13} className="animate-spin" /> Finding the road route…
      </p>
    );
  if (status === "error")
    return (
      <p className="flex items-start gap-2 rounded-xl bg-warning/10 p-2.5 text-xs text-warning">
        <TriangleAlert size={14} className="mt-px shrink-0" />
        <span>{error}. Showing straight-line distances instead.</span>
      </p>
    );
  return null;
}

export function MeasurePanel() {
  const points = useToolStore((s) => s.measurePoints);
  const mode = useToolStore((s) => s.measureMode);
  const undo = useToolStore((s) => s.undoMeasurePoint);
  const clear = useToolStore((s) => s.clearMeasure);
  const route = useRouteStore((s) => s.route);

  if (!points.length)
    return (
      <div className="space-y-4">
        <MeasureOptions />
        <EmptyState
          animation="pin"
          title="Click two places on the map"
          description="Click markers (they snap) or anywhere on the map. Add more points to plan a multi-stop trip."
        />
      </div>
    );

  const positions = points.map((p) => p.position);
  const straightTotal = pathLengthKm(positions);
  const road = mode === "road" ? route : null;
  const total = road ? road.distanceKm : straightTotal;
  const first = positions[0];
  const last = positions[positions.length - 1];
  const bearing = positions.length > 1 ? bearingDeg(first, last) : null;
  const direct = positions.length > 1 ? distanceKm(first, last) : 0;
  const name = (i: number) => points[i].label ?? `Point ${i + 1}`;
  const legKm = (i: number) => road?.legs[i - 1]?.distanceKm ?? distanceKm(positions[i - 1], positions[i]);

  const metrics = road
    ? [
        { label: "By road", value: formatDistance(road.distanceKm) },
        { label: "Travel time", value: formatDuration(road.durationMin) },
        { label: "Straight", value: formatDistance(direct) },
      ]
    : [
        { label: "Total", value: formatDistance(total) },
        { label: "Direct", value: positions.length > 1 ? formatDistance(direct) : "—" },
        { label: "Bearing", value: bearing === null ? "—" : `${Math.round(bearing)}° ${compassLabel(bearing)}` },
      ];

  const copy = async () => {
    const summary = road ? `${formatDistance(total)} by road, about ${formatDuration(road.durationMin)}` : formatDistance(total);
    await navigator.clipboard.writeText(`${points.map((_, i) => name(i)).join(" → ")}: ${summary}`);
    toast("Measurement copied");
  };

  return (
    <div className="space-y-4">
      <MeasureOptions />
      <Section
        title="Measurement"
        action={
          <div className="flex gap-1">
            <Button size="sm" variant="ghost" icon={<Undo2 size={13} />} onClick={undo}>
              Undo
            </Button>
            <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={clear}>
              Clear
            </Button>
          </div>
        }
      >
        <MetricGrid items={metrics} />
        {mode === "road" && <RouteStatusNote />}
        {road && direct > 0 && (
          <p className="text-[11px] text-muted">
            The road route is {(road.distanceKm / Math.max(direct, 0.001)).toFixed(2)}× the straight-line distance. Times
            assume free-flowing traffic.
          </p>
        )}
        <ol className="relative space-y-0 border-l-2 border-dashed border-accent/40 pl-4">
          {points.map((p, i) => (
            <li key={i} className="relative pb-3 last:pb-0">
              <span className="absolute top-1 -left-[22px] size-2.5 rounded-full border-2 border-surface-solid bg-accent" />
              <div className="text-sm font-medium">{p.label ?? `Point ${i + 1}`}</div>
              {i > 0 && (
                <div className="font-mono text-[11px] text-muted">
                  +{formatDistance(legKm(i))}
                  {road?.legs[i - 1] && ` · ${formatDuration(road.legs[i - 1].durationMin)}`}
                </div>
              )}
            </li>
          ))}
        </ol>
        <Button size="sm" icon={<Copy size={13} />} onClick={copy} className="w-full">
          Copy result
        </Button>
      </Section>
    </div>
  );
}
