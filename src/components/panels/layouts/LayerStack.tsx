import { motion } from "motion/react";
import { useState } from "react";
import { Slider } from "@/components/ui/Slider";
import { Switch } from "@/components/ui/Switch";
import { OVERLAYS, type OverlayId } from "@/config/overlays";
import { cn } from "@/lib/cn";
import { useDataStore } from "@/store/dataStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";

const REMOTE = new Set<OverlayId>(["upazilas", "rivers", "districts", "divisionAreas"]);

/**
 * The map's layers as an isometric stack, in the order they are drawn. Click a
 * slab or switch to toggle a layer; select its name to adjust the opacity.
 */
export function LayerStack() {
  const overlays = useMapSettingsStore((s) => s.overlays);
  const setOverlay = useMapSettingsStore((s) => s.setOverlay);
  const toggleOverlay = useMapSettingsStore((s) => s.toggleOverlay);
  const ready = useDataStore((s) => s.status === "ready");
  const [selectedId, setSelectedId] = useState<OverlayId>("divisionAreas");
  const selected = OVERLAYS.find((o) => o.id === selectedId)!;

  return (
    <div className="rounded-2xl border border-line bg-surface-2/40 p-3 pt-4">
      <ul>
        {OVERLAYS.map((o, i) => {
          const { visible, opacity } = overlays[o.id];
          return (
            <li key={o.id} className="relative flex h-11 items-center gap-3" style={{ zIndex: OVERLAYS.length - i }}>
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={() => toggleOverlay(o.id)}
                className="w-[104px] shrink-0"
              >
                <Slab color={o.color} visible={visible} opacity={opacity} />
              </button>
              <button
                type="button"
                aria-pressed={selectedId === o.id}
                onClick={() => setSelectedId(o.id)}
                className={cn("min-w-0 flex-1 text-left transition-colors hover:text-accent", !visible && "text-muted")}
              >
                <span className={cn("block truncate text-sm", selectedId === o.id ? "font-bold" : "font-medium")}>{o.name}</span>
              </button>
              <Switch label={o.name} checked={visible} onChange={(v) => setOverlay(o.id, { visible: v })} />
            </li>
          );
        })}
      </ul>
      <div className="mt-5 border-t border-line pt-3">
        <p className="mb-2 text-xs text-muted">{REMOTE.has(selected.id) && !ready ? "Loading data…" : selected.description}</p>
        <Slider
          label={`${selected.name} opacity`}
          value={Math.round(overlays[selected.id].opacity * 100)}
          min={10}
          max={100}
          step={5}
          format={(v) => `${v}%`}
          onChange={(v) => setOverlay(selected.id, { opacity: v / 100, visible: true })}
        />
      </div>
    </div>
  );
}

const OUTLINE = "M0-26 58 0V9L0 35-58 9V0Z";

function Slab({ color, visible, opacity }: { color: string; visible: boolean; opacity: number }) {
  return (
    <motion.svg
      viewBox="-60 -28 120 65"
      className="block w-full cursor-pointer overflow-visible"
      initial={false}
      animate={{ x: visible ? 0 : -5, scale: visible ? 1 : 0.86 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", bounce: 0.35, duration: 0.5 }}
    >
      <path d={OUTLINE} fill="var(--surface-solid)" />
      <g style={{ opacity: visible ? 0.45 + opacity * 0.55 : 0.12, transition: "opacity .25s" }}>
        <path d={OUTLINE} fill={color} />
        <path d="M-58 0 0 26V35L-58 9Z" fill="#000" opacity="0.18" />
        <path d="M58 0 0 26V35L58 9Z" fill="#000" opacity="0.36" />
      </g>
      <path
        d="M0-26 58 0 0 26-58 0Z"
        fill="none"
        stroke={visible ? "var(--surface-solid)" : color}
        strokeWidth="1.5"
        strokeDasharray={visible ? undefined : "4 4"}
      />
    </motion.svg>
  );
}
