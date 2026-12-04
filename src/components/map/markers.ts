import L from "leaflet";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { PoiKind } from "@/types/geo";
import { overlayColor } from "@/config/overlays";
import { PoiIcon } from "./PoiIcon";

const kindColor: Record<PoiKind, string> = {
  place: overlayColor("places"),
  city: overlayColor("cities"),
  division: overlayColor("divisions"),
  upazila: overlayColor("upazilas"),
};

export const poiColor = (kind: PoiKind) => kindColor[kind];

const cache = new Map<string, L.DivIcon>();

/**
 * Teardrop pin rendered as a DivIcon. `scale` lets cities grow with population.
 * Icons are cached because Leaflet re-creates DOM when the icon instance changes.
 */
export function createPinIcon(kind: PoiKind, scale = 1): L.DivIcon {
  const key = `${kind}:${scale.toFixed(2)}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const size = Math.round(30 * scale);
  const color = kindColor[kind];
  const svg = renderToStaticMarkup(createElement(PoiIcon, { kind, size: Math.round(size * 0.45) }));
  const icon = L.divIcon({
    className: "poi-marker",
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
    tooltipAnchor: [0, -size],
    html: `
      <div class="group relative" style="width:${size}px;height:${size}px">
        <div class="absolute inset-0 rounded-[50%_50%_50%_0] -rotate-45 border-2 border-white shadow-lg transition-transform duration-200 group-hover:scale-110"
             style="background:linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 70%, black))"></div>
        <div class="absolute inset-0 grid place-items-center pb-[18%] text-white">${svg}</div>
      </div>`,
  });
  cache.set(key, icon);
  return icon;
}

/** Small round handle used for measure vertices and analysis centres. */
export function createDotIcon(color: string, pulse = false): L.DivIcon {
  return L.divIcon({
    className: "poi-marker",
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    html: `
      <div class="relative size-[18px]">
        ${pulse ? `<span class="absolute inset-0 rounded-full animate-pulse-ring" style="background:${color}"></span>` : ""}
        <span class="absolute inset-0 rounded-full border-[3px] border-white shadow-md" style="background:${color}"></span>
      </div>`,
  });
}
