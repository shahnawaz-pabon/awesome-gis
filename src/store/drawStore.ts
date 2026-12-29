import type { FeatureCollection, Geometry } from "geojson";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SHAPE_COLORS } from "@/config/map";
import type { DrawShape, DrawnFeature, DrawnProps } from "@/types/geo";

export interface ShapeDraft {
  geometry: Geometry;
  /** Circles only, in metres. */
  radius?: number;
}

interface DrawState {
  features: DrawnFeature[];
  /** Shape whose geometry is being edited on the map, and its unsaved changes. */
  editingId: string | null;
  draft: ShapeDraft | null;
  startEdit: (id: string) => void;
  setDraft: (draft: ShapeDraft) => void;
  commitEdit: () => void;
  cancelEdit: () => void;
  add: (geometry: Geometry, shape: DrawShape, extra?: Partial<DrawnProps>) => DrawnFeature;
  update: (id: string, patch: Partial<DrawnProps>) => void;
  remove: (id: string) => void;
  clear: () => void;
  importCollection: (collection: FeatureCollection) => number;
}

const uid = () => Math.random().toString(36).slice(2, 10);

const shapeFromGeometry = (geometry: Geometry): DrawShape => {
  if (geometry.type === "Point" || geometry.type === "MultiPoint") return "Marker";
  if (geometry.type.includes("LineString")) return "Line";
  return "Polygon";
};

/** User-drawn shapes, persisted to localStorage so work survives a reload. */
export const useDrawStore = create<DrawState>()(
  persist(
    (set, get) => ({
      features: [],
      editingId: null,
      draft: null,
      startEdit: (editingId) => set({ editingId, draft: null }),
      setDraft: (draft) => set({ draft }),
      cancelEdit: () => set({ editingId: null, draft: null }),
      commitEdit: () => {
        const { editingId, draft, features } = get();
        set({
          editingId: null,
          draft: null,
          features: features.map((f) => {
            if (!draft || f.properties.id !== editingId) return f;
            // A rectangle with moved corners is just a polygon.
            const shape = f.properties.shape === "Rectangle" ? "Polygon" : f.properties.shape;
            return { ...f, geometry: draft.geometry, properties: { ...f.properties, shape, radius: draft.radius } };
          }),
        });
      },
      add: (geometry, shape, extra) => {
        const count = get().features.filter((f) => f.properties.shape === shape).length + 1;
        const feature: DrawnFeature = {
          type: "Feature",
          geometry,
          properties: {
            id: uid(),
            name: `${shape} ${count}`,
            shape,
            color: SHAPE_COLORS[get().features.length % SHAPE_COLORS.length],
            visible: true,
            createdAt: Date.now(),
            ...extra,
          },
        };
        set({ features: [...get().features, feature] });
        return feature;
      },
      update: (id, patch) =>
        set({
          features: get().features.map((f) =>
            f.properties.id === id ? { ...f, properties: { ...f.properties, ...patch } } : f
          ),
        }),
      remove: (id) => {
        if (get().editingId === id) get().cancelEdit();
        set({ features: get().features.filter((f) => f.properties.id !== id) });
      },
      clear: () => set({ features: [], editingId: null, draft: null }),
      importCollection: (collection) => {
        const valid = collection.features.filter((f) => f.geometry);
        valid.forEach((f) => {
          const props = (f.properties ?? {}) as Partial<DrawnProps>;
          get().add(f.geometry, props.shape ?? shapeFromGeometry(f.geometry), {
            name: typeof props.name === "string" ? props.name : undefined,
            color: typeof props.color === "string" ? props.color : undefined,
            radius: props.radius,
          });
        });
        return valid.length;
      },
    }),
    { name: "awesome-gis:drawings", version: 1, partialize: (s) => ({ features: s.features }) }
  )
);
