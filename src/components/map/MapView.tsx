import { MapContainer, ScaleControl } from "react-leaflet";
import { DEFAULT_CENTER, DEFAULT_ZOOM, MAX_BOUNDS, MAX_ZOOM, MIN_ZOOM } from "@/config/map";
import { useExperienceStore } from "@/store/experienceStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { useToolStore } from "@/store/toolStore";
import { BasemapLayer } from "./layers/BasemapLayer";
import { CitiesLayer } from "./layers/CitiesLayer";
import { DistrictsLayer } from "./layers/DistrictsLayer";
import { DivisionAreasLayer } from "./layers/DivisionAreasLayer";
import { DivisionsLayer } from "./layers/DivisionsLayer";
import { DrawnLayer } from "./layers/DrawnLayer";
import { LocationLayer } from "./layers/LocationLayer";
import { PlacesLayer } from "./layers/PlacesLayer";
import { QuizLayer } from "./layers/QuizLayer";
import { RiversLayer } from "./layers/RiversLayer";
import { TourLayer } from "./layers/TourLayer";
import { UpazilasLayer } from "./layers/UpazilasLayer";
import { BufferLayer } from "./tools/BufferLayer";
import { DrawController } from "./tools/DrawController";
import { MapEvents } from "./tools/MapEvents";
import { MeasureLayer } from "./tools/MeasureLayer";
import { RadiusLayer } from "./tools/RadiusLayer";
import { ShapeEditor } from "./tools/ShapeEditor";

/** The Leaflet map with every data layer and tool overlay, ordered bottom → top. */
export function MapView() {
  const overlays = useMapSettingsStore((s) => s.overlays);
  const showScale = useMapSettingsStore((s) => s.widgets.scale);
  const activeTool = useToolStore((s) => s.activeTool);
  const mode = useExperienceStore((s) => s.mode);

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

      {mode === "tour" && <TourLayer />}
      {mode === "quiz" && <QuizLayer />}

      {!mode && (
        <>
          {overlays.divisionAreas.visible && <DivisionAreasLayer opacity={overlays.divisionAreas.opacity} />}
          {overlays.districts.visible && <DistrictsLayer opacity={overlays.districts.opacity} />}
          {overlays.upazilas.visible && <UpazilasLayer opacity={overlays.upazilas.opacity} />}
          {overlays.rivers.visible && <RiversLayer opacity={overlays.rivers.opacity} />}
          <DrawnLayer />
        </>
      )}

      {activeTool === "buffer" && <BufferLayer />}
      {activeTool === "radius" && <RadiusLayer />}

      {!mode && (
        <>
          {overlays.divisions.visible && <DivisionsLayer opacity={overlays.divisions.opacity} />}
          {overlays.cities.visible && <CitiesLayer opacity={overlays.cities.opacity} />}
          {overlays.places.visible && <PlacesLayer opacity={overlays.places.opacity} />}
        </>
      )}

      {activeTool === "measure" && <MeasureLayer />}
      <LocationLayer />

      <MapEvents />
      <DrawController />
      <ShapeEditor />
    </MapContainer>
  );
}
