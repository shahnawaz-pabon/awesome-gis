import { House, LocateFixed, Maximize, Minimize, Minus, Plus, Printer } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { DEFAULT_CENTER, DEFAULT_ZOOM } from "@/config/map";
import { useMapStore } from "@/store/mapStore";
import { useUiStore } from "@/store/uiStore";

function ControlButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center text-muted transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-surface-2 hover:text-accent active:scale-90"
    >
      {children}
    </button>
  );
}

const Group = ({ children }: { children: ReactNode }) => (
  <div className="glass flex flex-col divide-y divide-line overflow-hidden rounded-xl">{children}</div>
);

/** Floating navigation controls on the right edge of the map. */
export function MapControls() {
  const map = useMapStore((s) => s.map);
  const openPrint = useUiStore((s) => s.setPrintDialogOpen);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = () =>
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();

  return (
    <div className="no-print pointer-events-auto flex flex-col gap-2">
      <Group>
        <ControlButton label="Zoom in" onClick={() => map?.zoomIn()}>
          <Plus size={18} />
        </ControlButton>
        <ControlButton label="Zoom out" onClick={() => map?.zoomOut()}>
          <Minus size={18} />
        </ControlButton>
      </Group>
      <Group>
        <ControlButton label="My location" onClick={() => map?.locate({ setView: true, maxZoom: 14 })}>
          <LocateFixed size={18} />
        </ControlButton>
        <ControlButton label="Reset view" onClick={() => map?.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 1 })}>
          <House size={18} />
        </ControlButton>
        <ControlButton label={fullscreen ? "Exit fullscreen" : "Fullscreen"} onClick={toggleFullscreen}>
          {fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
        </ControlButton>
      </Group>
      <Group>
        <ControlButton label="Print / export (P)" onClick={() => openPrint(true)}>
          <Printer size={18} />
        </ControlButton>
      </Group>
    </div>
  );
}
