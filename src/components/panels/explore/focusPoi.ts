import type { OverlayId } from "@/config/overlays";
import { useExperienceStore } from "@/store/experienceStore";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { useMapStore } from "@/store/mapStore";
import type { Poi, PoiKind } from "@/types/geo";

const overlayFor: Record<PoiKind, OverlayId> = {
  place: "places",
  city: "cities",
  division: "divisions",
  upazila: "upazilas",
};

/** Flies to a result and makes sure its layer is switched on. */
export function focusPoi(poi: Poi) {
  useExperienceStore.getState().exit();
  const settings = useMapSettingsStore.getState();
  const overlay = overlayFor[poi.kind];
  if (!settings.overlays[overlay].visible) settings.setOverlay(overlay, { visible: true });
  useMapStore.getState().flyTo(poi.position, poi.kind === "upazila" ? 11 : 12);
}
