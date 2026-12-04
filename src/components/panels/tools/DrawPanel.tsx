import { Circle, Download, MapPin, Pentagon, Spline, Square, Trash2, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useRef, type ChangeEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { downloadJson, timestamp } from "@/lib/download";
import { cn } from "@/lib/cn";
import { useDrawStore } from "@/store/drawStore";
import { toast } from "@/store/toastStore";
import { useToolStore } from "@/store/toolStore";
import type { DrawShape } from "@/types/geo";
import { DrawnLayerList } from "./DrawnLayerList";

const SHAPES: { shape: DrawShape; label: string; icon: typeof Pentagon }[] = [
  { shape: "Polygon", label: "Polygon", icon: Pentagon },
  { shape: "Rectangle", label: "Rectangle", icon: Square },
  { shape: "Circle", label: "Circle", icon: Circle },
  { shape: "Line", label: "Line", icon: Spline },
  { shape: "Marker", label: "Marker", icon: MapPin },
];

export function DrawPanel() {
  const drawShape = useToolStore((s) => s.drawShape);
  const setDrawShape = useToolStore((s) => s.setDrawShape);
  const features = useDrawStore((s) => s.features);
  const clear = useDrawStore((s) => s.clear);
  const importCollection = useDrawStore((s) => s.importCollection);
  const fileRef = useRef<HTMLInputElement>(null);

  const exportAll = () => downloadJson({ type: "FeatureCollection", features }, `awesome-gis-layers-${timestamp()}.geojson`);

  const onImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const json = JSON.parse(await file.text());
      const collection = json.type === "FeatureCollection" ? json : { type: "FeatureCollection", features: [json] };
      const count = importCollection(collection);
      toast(`Imported ${count} feature${count === 1 ? "" : "s"}`);
    } catch {
      toast("That file isn't valid GeoJSON", "error");
    }
  };

  return (
    <div className="space-y-6">
      <Section title="Draw a shape">
        <div className="grid grid-cols-5 gap-1.5">
          {SHAPES.map(({ shape, label, icon: Icon }) => {
            const active = drawShape === shape;
            return (
              <motion.button
                key={shape}
                type="button"
                whileTap={{ scale: 0.9 }}
                title={label}
                onClick={() => setDrawShape(active ? null : shape)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl border py-2.5 text-[10px] font-medium transition-all",
                  active
                    ? "border-transparent bg-warning text-white shadow-lg shadow-warning/30"
                    : "border-line text-muted hover:border-warning/40 hover:text-warning"
                )}
              >
                <Icon size={18} />
                {label}
              </motion.button>
            );
          })}
        </div>
        {drawShape && (
          <p className="animate-fade-in rounded-xl bg-warning/10 px-3 py-2 text-xs text-warning">
            {drawShape === "Polygon" || drawShape === "Line"
              ? "Click to add vertices, click the first point (or the last one) to finish."
              : drawShape === "Marker"
                ? "Click the map to drop a marker."
                : "Click and drag on the map."}
          </p>
        )}
      </Section>

      <Section
        title={`My layers (${features.length})`}
        action={
          features.length > 0 && (
            <Button size="sm" variant="ghost" icon={<Trash2 size={13} />} onClick={clear}>
              Clear all
            </Button>
          )
        }
      >
        <DrawnLayerList />
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept=".geojson,.json,application/geo+json" hidden onChange={onImport} />
          <Button size="sm" icon={<Upload size={13} />} className="flex-1" onClick={() => fileRef.current?.click()}>
            Import GeoJSON
          </Button>
          <Button size="sm" icon={<Download size={13} />} className="flex-1" onClick={exportAll} disabled={!features.length}>
            Export
          </Button>
        </div>
      </Section>
    </div>
  );
}
