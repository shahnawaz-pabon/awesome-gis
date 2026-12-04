import { Slider } from "@/components/ui/Slider";
import { Switch } from "@/components/ui/Switch";
import { OVERLAYS } from "@/config/overlays";
import { useDataStore } from "@/store/dataStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";

const REMOTE = new Set(["upazilas", "rivers"]);

/** Toggle and opacity control for each thematic layer. */
export function OverlayList() {
  const overlays = useMapSettingsStore((s) => s.overlays);
  const setOverlay = useMapSettingsStore((s) => s.setOverlay);
  const status = useDataStore((s) => s.status);

  return (
    <ul className="space-y-2">
      {OVERLAYS.map((o) => {
        const state = overlays[o.id];
        const loading = REMOTE.has(o.id) && status !== "ready";
        return (
          <li key={o.id} className="rounded-xl border border-line bg-surface-2/40 p-3">
            <div className="flex items-center gap-3">
              <span className="size-2.5 rounded-full" style={{ background: o.color, boxShadow: `0 0 0 4px ${o.color}22` }} />
              <span className="flex-1">
                <span className="block text-sm font-medium">{o.name}</span>
                <span className="block text-[11px] text-muted">{loading ? "Loading data…" : o.description}</span>
              </span>
              <Switch label={o.name} checked={state.visible} onChange={(visible) => setOverlay(o.id, { visible })} />
            </div>
            {state.visible && (
              <div className="mt-3 animate-fade-in">
                <Slider
                  label="Opacity"
                  value={Math.round(state.opacity * 100)}
                  min={10}
                  max={100}
                  step={5}
                  format={(v) => `${v}%`}
                  onChange={(v) => setOverlay(o.id, { opacity: v / 100 })}
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
