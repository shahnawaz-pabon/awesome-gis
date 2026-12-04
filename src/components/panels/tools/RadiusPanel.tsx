import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { Slider } from "@/components/ui/Slider";
import { useRadiusAnalysis } from "@/hooks/useRadiusAnalysis";
import { formatArea, formatCoord, formatNumber } from "@/lib/format";
import { useToolStore } from "@/store/toolStore";
import { MetricGrid } from "./MetricGrid";
import { ResultList } from "./ResultList";

export function RadiusPanel() {
  const radiusKm = useToolStore((s) => s.radiusKm);
  const setRadiusKm = useToolStore((s) => s.setRadiusKm);
  const clear = useToolStore((s) => s.clearRadius);
  const result = useRadiusAnalysis();

  return (
    <div className="space-y-5">
      <Slider label="Search radius" value={radiusKm} min={1} max={200} onChange={setRadiusKm} format={(v) => `${v} km`} />

      {!result ? (
        <EmptyState title="Choose a centre" description="Click anywhere on the map, or a marker, to see what lies within the radius." />
      ) : (
        <Section
          title={result.center.label ?? "Custom centre"}
          action={
            <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={clear}>
              Clear
            </Button>
          }
        >
          <p className="-mt-2 font-mono text-[11px] text-muted">
            {formatCoord(result.center.position[0], "lat")}, {formatCoord(result.center.position[1], "lng")}
          </p>
          <MetricGrid
            items={[
              { label: "Area", value: formatArea(result.areaKm2 * 1_000_000) },
              { label: "Places", value: formatNumber(result.pois.length) },
              { label: "Upazilas", value: formatNumber(result.upazilas.length) },
            ]}
          />
          {result.pois.length ? (
            <ResultList items={result.pois} />
          ) : (
            <p className="text-xs text-muted">No places, cities or division HQs in range — try a larger radius.</p>
          )}
        </Section>
      )}
    </div>
  );
}
