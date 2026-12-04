import type { DivIcon } from "leaflet";
import type { ReactNode } from "react";
import { Marker, Popup, Tooltip } from "react-leaflet";
import { isPickingTool, useToolStore } from "@/store/toolStore";
import type { Poi } from "@/types/geo";

interface PoiMarkerProps {
  poi: Poi;
  icon: DivIcon;
  opacity?: number;
  popup?: ReactNode;
  popupWidth?: number;
}

/**
 * Marker that cooperates with analysis tools: while measuring / radius / buffer
 * is active, a click "snaps" the tool to this marker instead of opening the popup.
 */
export function PoiMarker({ poi, icon, opacity = 1, popup, popupWidth = 280 }: PoiMarkerProps) {
  const activeTool = useToolStore((s) => s.activeTool);
  const pickPoint = useToolStore((s) => s.pickPoint);
  const picking = isPickingTool(activeTool);

  return (
    <Marker
      position={poi.position}
      icon={icon}
      opacity={opacity}
      eventHandlers={{ click: () => picking && pickPoint({ position: poi.position, label: poi.name }) }}
    >
      <Tooltip direction="top" opacity={0.95}>
        <span className="font-medium">{poi.name}</span>
      </Tooltip>
      {!picking && popup && (
        <Popup minWidth={popupWidth} maxWidth={popupWidth}>
          {popup}
        </Popup>
      )}
    </Marker>
  );
}
