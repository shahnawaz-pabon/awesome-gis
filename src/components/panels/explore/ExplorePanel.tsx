import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { poiColor } from "@/components/map/markers";
import { PoiIcon } from "@/components/map/PoiIcon";
import { EmptyState } from "@/components/ui/EmptyState";
import { LottieAnimation, type LottieName } from "@/components/ui/LottieAnimation";
import { Kbd } from "@/components/ui/Kbd";
import { Section } from "@/components/ui/Section";
import { CATEGORY_COLORS } from "@/config/palette";
import { places } from "@/data/datasets";
import { useHotkeys } from "@/hooks/useHotkeys";
import { cn } from "@/lib/cn";
import { useExperienceStore } from "@/store/experienceStore";
import type { Poi } from "@/types/geo";
import { focusPoi } from "./focusPoi";
import { useSearch, type SearchFilter } from "./useSearch";

const FILTERS: { value: SearchFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "place", label: "Places" },
  { value: "city", label: "Cities" },
  { value: "division", label: "Divisions" },
  { value: "upazila", label: "Upazilas" },
];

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
          <Search size={16} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted group-focus-within:text-accent" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Bangladesh…"
            className="h-11 w-full rounded-full border border-line bg-surface-2/60 pr-12 pl-10 text-sm outline-none transition-all placeholder:text-muted focus:border-accent focus:bg-surface-solid focus:ring-4 focus:ring-accent/15"
          />
          <span className="absolute top-1/2 right-3.5 -translate-y-1/2">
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
                  ? "border-accent bg-accent/12 text-accent"
                  : "border-line text-muted hover:border-accent hover:text-accent"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {!query && filter === "all" && (
        <>
          <Discover />
          <FeaturedPlaces />
        </>
      )}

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

function Discover() {
  const startTour = useExperienceStore((s) => s.startTour);
  const startQuiz = useExperienceStore((s) => s.startQuiz);
  return (
    <div className="grid grid-cols-2 gap-3">
      <DiscoverCard art="route" title="Guided tour" text="Fly over 9 landmarks" onClick={startTour} />
      <DiscoverCard art="compass" title="District quiz" text="Find 8 of 64 districts" onClick={startQuiz} />
    </div>
  );
}

function DiscoverCard({ art, title, text, onClick }: { art: LottieName; title: string; text: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="logo-tile group rounded-2xl p-3 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-accent"
    >
      <LottieAnimation name={art} className="mx-auto size-24" />
      <span className="mt-1 block text-sm font-bold group-hover:text-accent">{title}</span>
      <span className="block text-xs text-muted">{text}</span>
    </button>
  );
}

function FeaturedPlaces() {
  return (
    <Section title="Featured places">
      <div className="scrollbar-thin -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2">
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
                : `linear-gradient(to top, rgb(0 0 0 / .55), transparent), linear-gradient(135deg, ${CATEGORY_COLORS[place.category]}, ${poiColor("division")})`,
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
