import { TileLayer } from "react-leaflet";
import { resolveBasemap } from "@/config/basemaps";
import { MAX_ZOOM } from "@/config/map";
import { useIsDark } from "@/hooks/useIsDark";
import { useMapSettingsStore } from "@/store/mapSettingsStore";

/** Active basemap; keyed by URL so switching swaps the tile layer cleanly. */
export function BasemapLayer() {
  const id = useMapSettingsStore((s) => s.basemap);
  const basemap = resolveBasemap(id, useIsDark());
  return (
    <TileLayer
      key={basemap.url}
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
