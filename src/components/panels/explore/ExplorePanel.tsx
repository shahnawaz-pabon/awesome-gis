import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { poiColor } from "@/components/map/markers";
import { PoiIcon } from "@/components/map/PoiIcon";
import { EmptyState } from "@/components/ui/EmptyState";
import { Kbd } from "@/components/ui/Kbd";
import { Section } from "@/components/ui/Section";
import { places } from "@/data/datasets";
import { useHotkeys } from "@/hooks/useHotkeys";
import { cn } from "@/lib/cn";
import { useMapSettingsStore } from "@/store/mapSettingsStore";
import { useMapStore } from "@/store/mapStore";
import type { Poi, PoiKind } from "@/types/geo";
import { useSearch, type SearchFilter } from "./useSearch";

const FILTERS: { value: SearchFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "place", label: "Places" },
  { value: "city", label: "Cities" },
  { value: "division", label: "Divisions" },
  { value: "upazila", label: "Upazilas" },
];

const overlayFor: Record<PoiKind, "places" | "cities" | "divisions" | "upazilas"> = {
  place: "places",
  city: "cities",
  division: "divisions",
  upazila: "upazilas",
};

/** Flies to a result and makes sure its layer is switched on. */
function focusPoi(poi: Poi) {
  const settings = useMapSettingsStore.getState();
  const overlay = overlayFor[poi.kind];
  if (!settings.overlays[overlay].visible) settings.setOverlay(overlay, { visible: true });
  useMapStore.getState().flyTo(poi.position, poi.kind === "upazila" ? 11 : 12);
}

export function ExplorePanel() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const { results, total } = useSearch(query, filter);

  useHotkeys({ "/": () => inputRef.current?.focus() });

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="group relative">
          <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted group-focus-within:text-accent" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Bangladesh…"
            className="h-11 w-full rounded-xl border border-line bg-surface-2/60 pr-16 pl-9 text-sm outline-none transition-all placeholder:text-muted focus:border-accent focus:bg-surface-solid focus:ring-4 focus:ring-accent/15"
          />
          <span className="absolute top-1/2 right-3 -translate-y-1/2">
            {query ? (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-muted hover:text-fg">
                <X size={16} />
              </button>
            ) : (
              <Kbd>/</Kbd>
            )}
          </span>
        </div>
        <div className="scrollbar-thin -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-all",
                filter === f.value
                  ? "border-transparent bg-fg text-app"
                  : "border-line text-muted hover:border-fg/30 hover:text-fg"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {!query && filter === "all" && <FeaturedPlaces />}

      <Section title={query ? `${total} result${total === 1 ? "" : "s"}` : "Browse"}>
        {results.length ? (
          <ul className="space-y-1">
            <AnimatePresence initial={false}>
              {results.map((poi, i) => (
                <motion.li
                  key={poi.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 12) * 0.02 } }}
                  exit={{ opacity: 0 }}
                >
                  <ResultRow poi={poi} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <EmptyState title="Nothing found" description="Try another spelling or a different filter." />
        )}
      </Section>
    </div>
  );
}

function ResultRow({ poi }: { poi: Poi }) {
  const color = poiColor(poi.kind);
  return (
    <button
      type="button"
      onClick={() => focusPoi(poi)}
      className="group flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-surface-2"
    >
      <span
        className="grid size-9 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-110"
        style={{ color, background: `color-mix(in oklab, ${color} 14%, transparent)` }}
      >
        <PoiIcon kind={poi.kind} size={16} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{poi.name}</span>
        {poi.subtitle && <span className="block truncate text-xs text-muted">{poi.subtitle}</span>}
      </span>
      <span className="text-[10px] font-medium tracking-wide text-muted uppercase opacity-0 transition-opacity group-hover:opacity-100">
        Fly →
      </span>
    </button>
  );
}

function FeaturedPlaces() {
  return (
    <Section title="Featured places">
      <div className="scrollbar-thin -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2">
        {places.map((place) => (
          <motion.button
            key={place.id}
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => focusPoi(place)}
            className="relative h-32 w-44 shrink-0 snap-start overflow-hidden rounded-2xl text-left text-white shadow-md"
            style={{
              background: place.picture
                ? `linear-gradient(to top, rgb(0 0 0 / .75), transparent 60%), center/cover url("${place.picture}")`
                : `linear-gradient(to top, rgb(0 0 0 / .55), transparent), linear-gradient(135deg, ${poiColor("place")}, #7c2d12)`,
            }}
          >
            <span className="absolute top-2 left-2 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-medium backdrop-blur">
              {place.category}
            </span>
            <span className="absolute inset-x-3 bottom-2.5">
              <span className="block text-sm leading-tight font-semibold">{place.name}</span>
              <span className="block text-[11px] text-white/75">{place.subtitle}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </Section>
  );
}
