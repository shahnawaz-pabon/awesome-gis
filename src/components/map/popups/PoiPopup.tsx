import { ExternalLink, Radius, Ruler } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { WeatherRow } from "@/components/weather/WeatherRow";
import { cn } from "@/lib/cn";
import { formatCoord } from "@/lib/format";
import { useMapStore } from "@/store/mapStore";
import { useToolStore } from "@/store/toolStore";
import { useUiStore } from "@/store/uiStore";
import type { PhotoCredit as PhotoCreditInfo, Poi } from "@/types/geo";
import { poiColor } from "../markers";
import { PoiIcon } from "../PoiIcon";

interface PoiPopupProps {
  poi: Poi;
  badge: string;
  picture?: string;
  credit?: PhotoCreditInfo;
  description?: string;
  link?: string;
  details?: { label: string; value: ReactNode }[];
}

/** Rich popup card shared by every point layer, with quick-start analysis actions. */
export function PoiPopup({ poi, badge, picture, credit, description, link, details = [] }: PoiPopupProps) {
  const color = poiColor(poi.kind);

  const startTool = (tool: "measure" | "radius") => {
    const store = useToolStore.getState();
    if (store.activeTool !== tool) store.setActiveTool(tool);
    if (tool === "measure") store.clearMeasure();
    store.pickPoint({ position: poi.position, label: poi.name });
    useUiStore.getState().openPanel("tools");
    useUiStore.getState().setPanelOpen(true);
    useMapStore.getState().map?.closePopup();
  };

  return (
    <article className="overflow-hidden rounded-2xl text-fg">
      <div
        className="relative h-28 bg-cover bg-center"
        style={{
          backgroundImage: picture
            ? `linear-gradient(to top, rgb(0 0 0 / .55), transparent 60%), url("${picture}")`
            : `radial-gradient(circle at 30% 20%, color-mix(in oklab, ${color} 70%, white), ${color})`,
        }}
      >
        {!picture && (
          <div className="absolute inset-0 grid place-items-center text-white/80">
            <PoiIcon kind={poi.kind} size={40} />
          </div>
        )}
        {credit && <PhotoCredit credit={credit} />}
        <div className={cn("absolute left-3", credit ? "top-2.5" : "bottom-2")}>
          <Badge color="#fff">{badge}</Badge>
        </div>
      </div>
      <div className="space-y-2 p-3.5">
        <div>
          <h3 className="text-[15px] leading-tight font-semibold">{poi.name}</h3>
          {poi.subtitle && <p className="text-xs text-muted">{poi.subtitle}</p>}
        </div>
        {description && <p className="line-clamp-4 text-xs leading-relaxed text-muted">{description}</p>}
        <WeatherRow position={poi.position} />
        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-[10px] tracking-wide text-muted uppercase">{d.label}</dt>
              <dd className="font-medium">{d.value}</dd>
            </div>
          ))}
          <div className="col-span-2">
            <dt className="text-[10px] tracking-wide text-muted uppercase">Coordinates</dt>
            <dd className="font-mono text-[11px]">
              {formatCoord(poi.position[0], "lat")}, {formatCoord(poi.position[1], "lng")}
            </dd>
          </div>
        </dl>
        <div className="flex gap-1.5 pt-1">
          <PopupAction onClick={() => startTool("radius")} icon={<Radius size={13} />}>
            Nearby
          </PopupAction>
          <PopupAction onClick={() => startTool("measure")} icon={<Ruler size={13} />}>
            Measure
          </PopupAction>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium !text-accent hover:bg-accent/10"
            >
              Wiki <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function PopupAction({ onClick, icon, children }: { onClick: () => void; icon: ReactNode; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-fg"
    >
      {icon}
      {children}
    </button>
  );
}
