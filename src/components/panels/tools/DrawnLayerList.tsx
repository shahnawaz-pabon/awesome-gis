import { AnimatePresence, motion } from "motion/react";
import { Eye, EyeOff, Focus, Trash2, Waypoints } from "lucide-react";
import { useState } from "react";
import { geoJSON } from "leaflet";
import { ColorSwatches } from "@/components/ui/ColorSwatches";
import { EmptyState } from "@/components/ui/EmptyState";
import { IconButton } from "@/components/ui/IconButton";
import { featureMetrics } from "@/lib/geo";
import { formatArea, formatDistance } from "@/lib/format";
import { useDrawStore } from "@/store/drawStore";
import { useMapStore } from "@/store/mapStore";
import { useToolStore } from "@/store/toolStore";
import type { DrawnFeature } from "@/types/geo";

/** Imported multi-part geometries have no single layer to put handles on. */
const EDITABLE = new Set(["Point", "LineString", "Polygon"]);

const describe = (f: DrawnFeature) => {
  const m = featureMetrics(f);
  if (f.properties.shape === "Circle" && f.properties.radius) return `r ${formatDistance(f.properties.radius / 1000)} · ${formatArea(m.area)}`;
  if (m.area) return `${formatArea(m.area)} · ${formatDistance(m.length)} perimeter`;
  if (m.length) return formatDistance(m.length);
  return "Point";
};

/** Editable list of drawn shapes: rename, reshape, recolour, hide, zoom to, delete. */
export function DrawnLayerList() {
  const features = useDrawStore((s) => s.features);
  if (!features.length)
    return <EmptyState title="No layers yet" description="Shapes you draw or import appear here and are saved in your browser." />;

  return (
    <ul className="space-y-2">
      <AnimatePresence initial={false}>
        {features.map((f) => (
          <motion.li
            key={f.properties.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -30 }}
          >
            <DrawnLayerItem feature={f} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function DrawnLayerItem({ feature }: { feature: DrawnFeature }) {
  const { id, name, color, visible } = feature.properties;
  const update = useDrawStore((s) => s.update);
  const remove = useDrawStore((s) => s.remove);
  const map = useMapStore((s) => s.map);
  const editing = useDrawStore((s) => s.editingId === id);
  const startEdit = useDrawStore((s) => s.startEdit);
  const cancelEdit = useDrawStore((s) => s.cancelEdit);
  const [expanded, setExpanded] = useState(false);

  const zoomTo = () => {
    const bounds = geoJSON(feature).getBounds();
    if (bounds.isValid()) map?.flyToBounds(bounds, { paddingTopLeft: [60, 100], paddingBottomRight: [80, 60], maxZoom: 15, duration: 1 });
  };

  const toggleEdit = () => {
    if (editing) return cancelEdit();
    if (!visible) update(id, { visible: true });
    useToolStore.getState().setDrawShape(null);
    startEdit(id);
    zoomTo();
  };

  return (
    <div className="rounded-xl border border-line bg-surface-2/40 p-2.5">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Change colour"
          onClick={() => setExpanded((v) => !v)}
          className="size-4 shrink-0 rounded-md ring-2 ring-white/60 transition-transform hover:scale-110"
          style={{ background: color }}
        />
        <input
          value={name}
          onChange={(e) => update(id, { name: e.target.value })}
          className="min-w-0 flex-1 rounded-md bg-transparent px-1 text-sm font-medium outline-none focus:bg-surface-solid focus:ring-1 focus:ring-accent"
          aria-label="Layer name"
        />
        <IconButton size="sm" label="Zoom to layer" onClick={zoomTo}>
          <Focus size={14} />
        </IconButton>
        {EDITABLE.has(feature.geometry.type) && (
          <IconButton size="sm" label={editing ? "Stop editing" : "Edit shape"} active={editing} onClick={toggleEdit}>
            <Waypoints size={14} />
          </IconButton>
        )}
        <IconButton size="sm" label={visible ? "Hide" : "Show"} onClick={() => update(id, { visible: !visible })}>
          {visible ? <Eye size={14} /> : <EyeOff size={14} />}
        </IconButton>
        <IconButton size="sm" label="Delete" onClick={() => remove(id)} className="hover:!text-danger">
          <Trash2 size={14} />
        </IconButton>
      </div>
      <div className="mt-1 pl-6 font-mono text-[11px] text-muted">{describe(feature)}</div>
      {expanded && (
        <div className="mt-2 animate-fade-in pl-6">
          <ColorSwatches value={color} onChange={(c) => update(id, { color: c })} />
        </div>
      )}
    </div>
  );
}
