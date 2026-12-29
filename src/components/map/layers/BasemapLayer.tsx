import { TileLayer } from "react-leaflet";
import { resolveBasemap } from "@/config/basemaps";
import { MAX_ZOOM } from "@/config/map";
import { useIsDark } from "@/hooks/useIsDark";
import { useExperienceStore } from "@/store/experienceStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";

/** Active basemap; keyed by URL so switching swaps the tile layer cleanly. */
export function BasemapLayer() {
  const chosen = useMapSettingsStore((s) => s.basemap);
  const mode = useExperienceStore((s) => s.mode);
  // The tour flies over imagery; the quiz needs a basemap without place names.
  const id = mode === "tour" ? "satellite" : mode === "quiz" ? "auto" : chosen;
  const basemap = resolveBasemap(id, useIsDark());
  return (
    <TileLayer
      key={`${basemap.url}-${mode === "tour"}`}
      // Darkened in dark mode (see styles/index.css), except on the tour.
      className={mode === "tour" ? undefined : `tiles-${basemap.id}`}
      url={basemap.url}
      attribution={basemap.attribution}
      subdomains={basemap.subdomains ?? "abc"}
      maxNativeZoom={basemap.maxNativeZoom}
      maxZoom={MAX_ZOOM}
      // Needed so tiles can be drawn into a canvas for PNG export.
      crossOrigin="anonymous"
    />
  );
}
