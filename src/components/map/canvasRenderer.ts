import type { Canvas } from "leaflet";
import type { GeoJSONProps } from "react-leaflet";

/**
 * Leaflet's GeoJSON forwards its options (including `renderer`) to every child
 * vector, but the typings don't declare it. This keeps the cast in one place.
 */
export const canvasRenderer = (renderer: Canvas) => ({ renderer }) as Partial<GeoJSONProps>;
