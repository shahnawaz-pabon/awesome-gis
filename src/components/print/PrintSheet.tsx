import { Navigation } from "lucide-react";
import { OVERLAYS } from "@/config/overlays";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { usePrintStore } from "@/store/printStore";

/** Title block shown above the map on the printed / exported sheet. */
export function PrintHeader() {
  const { title, subtitle } = usePrintStore();
  return (
    <header className="print-only mb-3">
      <div className="flex items-end justify-between border-b-2 border-slate-900 pb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        <div className="flex flex-col items-center text-slate-900">
          <Navigation size={22} className="-rotate-45 fill-slate-900" />
          <span className="text-[10px] font-bold">N</span>
        </div>
      </div>
    </header>
  );
}

/** Legend, date and credits below the map on the printed / exported sheet. */
export function PrintFooter() {
  const showLegend = usePrintStore((s) => s.showLegend);
  const overlays = useMapSettingsStore((s) => s.overlays);
  const visible = OVERLAYS.filter((o) => overlays[o.id].visible);

  return (
    <footer className="print-only mt-3 text-slate-700">
      <div className="flex items-start justify-between gap-6 text-[11px]">
        {showLegend && visible.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {visible.map((o) => (
              <li key={o.id} className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full" style={{ background: o.color }} />
                {o.name}
              </li>
            ))}
          </ul>
        )}
        <div className="ml-auto text-right text-slate-500">
          <div>{new Date().toLocaleDateString(undefined, { dateStyle: "long" })}</div>
          <div>Awesome GIS · © OpenStreetMap contributors</div>
        </div>
      </div>
    </footer>
  );
}
