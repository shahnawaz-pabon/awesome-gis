import { Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Section } from "@/components/ui/Section";
import { Slider } from "@/components/ui/Slider";
import { useBufferAnalysis } from "@/hooks/useBufferAnalysis";
import { downloadJson, timestamp } from "@/lib/download";
import { formatArea, formatDistance, formatNumber } from "@/lib/format";
import { useDrawStore } from "@/store/drawStore";
import { useToolStore } from "@/store/toolStore";
import { MetricGrid } from "./MetricGrid";
import { ResultList } from "./ResultList";

export function BufferPanel() {
  const bufferKm = useToolStore((s) => s.bufferKm);
  const setBufferKm = useToolStore((s) => s.setBufferKm);
  const source = useToolStore((s) => s.bufferSource);
  const setSource = useToolStore((s) => s.setBufferSource);
  const drawn = useDrawStore((s) => s.features);
  const result = useBufferAnalysis();

  return (
    <div className="space-y-5">
      <Slider
        label="Buffer distance"
        value={bufferKm}
        min={0.5}
        max={50}
        step={0.5}
        onChange={setBufferKm}
        format={(v) => formatDistance(v)}
      />

      {drawn.length > 0 && (
        <label className="block space-y-1.5">
          <span className="text-xs text-muted">Buffer one of my layers</span>
          <select
            value={source?.kind === "drawn" ? source.id : ""}
            onChange={(e) => setSource(e.target.value ? { kind: "drawn", id: e.target.value } : null)}
            className="h-9 w-full rounded-xl border border-line bg-surface-2/60 px-3 text-sm outline-none focus:border-accent"
          >
            <option value="">— Select a drawn shape —</option>
            {drawn.map((f) => (
              <option key={f.properties.id} value={f.properties.id}>
                {f.properties.name}
              </option>
            ))}
          </select>
        </label>
      )}

      {!result ? (
        <EmptyState
          title="Select a source"
          description="Click a point or marker, a river (turn on the Rivers layer) or one of your drawn shapes."
        />
      ) : (
        <Section
          title={`${result.label} + ${formatDistance(bufferKm)}`}
          action={
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                icon={<Download size={13} />}
                onClick={() => downloadJson(result.area, `buffer-${timestamp()}.geojson`)}
              >
                GeoJSON
              </Button>
              <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={() => setSource(null)}>
                Clear
              </Button>
            </div>
          }
        >
          <MetricGrid
            items={[
              { label: "Area", value: formatArea(result.metrics.area) },
              { label: "Places", value: formatNumber(result.pois.length) },
              { label: "Upazilas", value: formatNumber(result.upazilas.length) },
            ]}
          />
          {result.pois.length > 0 && <ResultList items={result.pois.map((poi) => ({ poi }))} />}
          {result.upazilas.length > 0 && (
            <details className="group rounded-xl bg-surface-2/40 p-2.5 text-xs">
              <summary className="cursor-pointer font-medium">Upazilas inside the buffer</summary>
              <div className="mt-2">
                <ResultList items={result.upazilas.map((poi) => ({ poi }))} max={40} />
              </div>
            </details>
          )}
        </Section>
      )}
    </div>
  );
}
