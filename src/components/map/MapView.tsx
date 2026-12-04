import { MapContainer, ScaleControl } from "react-leaflet";
import { DEFAULT_CENTER, DEFAULT_ZOOM, MAX_BOUNDS, MAX_ZOOM, MIN_ZOOM } from "@/config/map";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { useToolStore } from "@/store/toolStore";
import { BasemapLayer } from "./layers/BasemapLayer";
import { CitiesLayer } from "./layers/CitiesLayer";
import { DivisionsLayer } from "./layers/DivisionsLayer";
import { DrawnLayer } from "./layers/DrawnLayer";
import { LocationLayer } from "./layers/LocationLayer";
import { PlacesLayer } from "./layers/PlacesLayer";
import { RiversLayer } from "./layers/RiversLayer";
import { UpazilasLayer } from "./layers/UpazilasLayer";
import { BufferLayer } from "./tools/BufferLayer";
import { DrawController } from "./tools/DrawController";
import { MapEvents } from "./tools/MapEvents";
import { MeasureLayer } from "./tools/MeasureLayer";
import { RadiusLayer } from "./tools/RadiusLayer";

/** The Leaflet map with every data layer and tool overlay, ordered bottom → top. */
export function MapView() {
  const overlays = useMapSettingsStore((s) => s.overlays);
  const showScale = useMapSettingsStore((s) => s.widgets.scale);
  const activeTool = useToolStore((s) => s.activeTool);

  return (
    <MapContainer
      id="map"
      className="print-map size-full"
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      minZoom={MIN_ZOOM}
      maxZoom={MAX_ZOOM}
      maxBounds={MAX_BOUNDS}
      zoomControl={false}
      zoomSnap={0.5}
      worldCopyJump={false}
    >
      <BasemapLayer />
      {showScale && <ScaleControl position="bottomleft" imperial={false} />}

      {overlays.upazilas.visible && <UpazilasLayer opacity={overlays.upazilas.opacity} />}
      {overlays.rivers.visible && <RiversLayer opacity={overlays.rivers.opacity} />}
      <DrawnLayer />

      {activeTool === "buffer" && <BufferLayer />}
      {activeTool === "radius" && <RadiusLayer />}

      {overlays.divisions.visible && <DivisionsLayer opacity={overlays.divisions.opacity} />}
      {overlays.cities.visible && <CitiesLayer opacity={overlays.cities.opacity} />}
      {overlays.places.visible && <PlacesLayer opacity={overlays.places.opacity} />}

      {activeTool === "measure" && <MeasureLayer />}
      <LocationLayer />

      <MapEvents />
      <DrawController />
    </MapContainer>
  );
}
