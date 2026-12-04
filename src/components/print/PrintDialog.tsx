import { FileImage, Printer } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Switch } from "@/components/ui/Switch";
import { downloadUrl, timestamp } from "@/lib/download";
import { elementToPng, enterPrintLayout, exitPrintLayout, printWhenReady } from "@/lib/print";
import { useMapStore } from "@/store/mapStore";
import { usePrintStore, type Orientation } from "@/store/printStore";
import { toast } from "@/store/toastStore";
import { useUiStore } from "@/store/uiStore";

const inputClass =
  "h-10 w-full rounded-xl border border-line bg-surface-2/60 px-3 text-sm outline-none focus:border-accent focus:ring-4 focus:ring-accent/15";

/** Print options modal: title, orientation, legend; prints A4 or exports a PNG. */
export function PrintDialog() {
  const open = useUiStore((s) => s.printDialogOpen);
  const setOpen = useUiStore((s) => s.setPrintDialogOpen);
  const map = useMapStore((s) => s.map);
  const { title, subtitle, orientation, showLegend, set } = usePrintStore();
  const [busy, setBusy] = useState<"print" | "png" | null>(null);

  const run = async (kind: "print" | "png") => {
    if (!map) return;
    setBusy(kind);
    setOpen(false);
    set({ preparing: true });
    try {
      await enterPrintLayout(map, orientation);
      if (kind === "print") {
        await printWhenReady();
      } else {
        const stage = document.querySelector<HTMLElement>(".map-stage");
        if (stage) downloadUrl(await elementToPng(stage), `awesome-gis-${timestamp()}.png`);
        toast("Map exported as PNG");
      }
    } catch (error) {
      console.error(error);
      toast("Export failed — a tile server may block cross-origin images", "error");
    } finally {
      exitPrintLayout(map);
      set({ preparing: false });
      setBusy(null);
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title="Print & export"
      description="Creates an A4 map sheet with title, legend and scale."
      footer={
        <div className="flex gap-2">
          <Button className="flex-1" icon={<FileImage size={16} />} onClick={() => run("png")} disabled={!!busy}>
            Export PNG
          </Button>
          <Button variant="primary" className="flex-1" icon={<Printer size={16} />} onClick={() => run("print")} disabled={!!busy}>
            Print
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-xs text-muted">Title</span>
          <input className={inputClass} value={title} onChange={(e) => set({ title: e.target.value })} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-xs text-muted">Subtitle</span>
          <input className={inputClass} value={subtitle} onChange={(e) => set({ subtitle: e.target.value })} />
        </label>
        <div className="space-y-1.5">
          <span className="text-xs text-muted">Orientation</span>
          <SegmentedControl<Orientation>
            value={orientation}
            onChange={(o) => set({ orientation: o })}
            options={[
              { value: "landscape", label: "Landscape" },
              { value: "portrait", label: "Portrait" },
            ]}
          />
        </div>
        <div className="flex items-center justify-between rounded-xl bg-surface-2/50 px-3 py-2.5">
          <span className="text-sm">Include legend</span>
          <Switch label="Include legend" checked={showLegend} onChange={(v) => set({ showLegend: v })} />
        </div>
      </div>
    </Modal>
  );
}
