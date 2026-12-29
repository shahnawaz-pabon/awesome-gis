import { House, Maximize, Minimize, Minus, Plus, Printer } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useLocationStore } from "@/store/locationStore";
import { useMapStore } from "@/store/mapStore";
import { useUiStore } from "@/store/uiStore";

function ControlButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center text-muted transition-colors hover:bg-surface-2 hover:text-accent active:scale-90"
    >
      {children}
    </button>
  );
}

const Group = ({ children }: { children: ReactNode }) => (
  <div className="glass flex flex-col divide-y divide-line overflow-hidden rounded-full">{children}</div>
);

/** Floating navigation controls on the right edge of the map. */
export function MapControls() {
  const map = useMapStore((s) => s.map);
  const showMain = useLocationStore((s) => s.showMain);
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
        <ControlButton label="Reset view" onClick={showMain}>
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
