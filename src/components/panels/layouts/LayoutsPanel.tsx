import { Monitor, Moon, Presentation, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Section } from "@/components/ui/Section";
import { Switch } from "@/components/ui/Switch";
import { useMapSettingsStore, type WidgetId } from "@/store/mapSettingsStore";
import { useThemeStore, type ThemeMode } from "@/store/themeStore";
import { useUiStore } from "@/store/uiStore";
import { BasemapGallery } from "./BasemapGallery";
import { OverlayList } from "./OverlayList";

const WIDGETS: { id: WidgetId; label: string; description: string }[] = [
  { id: "legend", label: "Legend", description: "Explains visible layers" },
  { id: "minimap", label: "Overview map", description: "Inset locator map" },
  { id: "coordinates", label: "Coordinates", description: "Cursor position & zoom" },
  { id: "scale", label: "Scale bar", description: "Metric distance scale" },
];

export function LayoutsPanel() {
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);
  const widgets = useMapSettingsStore((s) => s.widgets);
  const toggleWidget = useMapSettingsStore((s) => s.toggleWidget);
  const reset = useMapSettingsStore((s) => s.reset);
  const setPresentation = useUiStore((s) => s.setPresentation);

  return (
    <div className="space-y-7">
      <Section title="Appearance">
        <SegmentedControl<ThemeMode>
          value={mode}
          onChange={setMode}
          options={[
            { value: "light", label: "Light", icon: <Sun size={13} /> },
            { value: "dark", label: "Dark", icon: <Moon size={13} /> },
            { value: "system", label: "Auto", icon: <Monitor size={13} /> },
          ]}
        />
      </Section>

      <Section title="Basemap">
        <BasemapGallery />
      </Section>

      <Section title="Layers">
        <OverlayList />
      </Section>

      <Section title="Map widgets">
        <ul className="divide-y divide-line rounded-xl border border-line bg-surface-2/40">
          {WIDGETS.map((w) => (
            <li key={w.id} className="flex items-center gap-3 px-3 py-2.5">
              <span className="flex-1">
                <span className="block text-sm font-medium">{w.label}</span>
                <span className="block text-[11px] text-muted">{w.description}</span>
              </span>
              <Switch label={w.label} checked={widgets[w.id]} onChange={() => toggleWidget(w.id)} />
            </li>
          ))}
        </ul>
      </Section>

      <div className="flex gap-2">
        <Button variant="primary" className="flex-1" icon={<Presentation size={15} />} onClick={() => setPresentation(true)}>
          Presentation
        </Button>
        <Button icon={<RotateCcw size={15} />} onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  );
}
