import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, Pause, Play, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { WeatherRow } from "@/components/weather/WeatherRow";
import { TOUR_STOPS } from "@/data/tour";
import { useHotkeys } from "@/hooks/useHotkeys";
import { useExperienceStore } from "@/store/experienceStore";

const STOP_MS = 11_000;

/** Story card of the guided tour: photo, text, live weather and playback controls. */
export function TourCard() {
  const { stop, playing, goTo, setPlaying, exit } = useExperienceStore();
  const place = TOUR_STOPS[stop];

  // Load the next photo early so it is there when the stop changes.
  useEffect(() => {
    new Image().src = TOUR_STOPS[(stop + 1) % TOUR_STOPS.length].picture;
  }, [stop]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => (stop === TOUR_STOPS.length - 1 ? setPlaying(false) : goTo(stop + 1)), STOP_MS);
    return () => clearTimeout(timer);
  }, [playing, stop, goTo, setPlaying]);

  useHotkeys(
    useMemo(() => {
      const { getState } = useExperienceStore;
      return { arrowright: () => getState().goTo(getState().stop + 1), arrowleft: () => getState().goTo(getState().stop - 1) };
    }, [])
  );

  return (
    <motion.section
      aria-label="Guided tour"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      className="glass pointer-events-auto w-full max-w-3xl overflow-hidden rounded-3xl bg-surface-solid"
    >
      <div className="flex gap-1 px-4 pt-3">
        {TOUR_STOPS.map((s, i) => (
          <button key={s.id} type="button" aria-label={`Go to ${s.name}`} onClick={() => goTo(i)} className="group flex-1 py-1.5">
            <span className="block h-1 overflow-hidden rounded-full bg-muted/25 group-hover:bg-muted/50">
              {i <= stop && (
                <motion.span
                  key={`${stop}-${playing}`}
                  className="block h-full rounded-full bg-accent"
                  initial={{ width: i === stop && playing ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: i === stop && playing ? STOP_MS / 1000 : 0, ease: "linear" }}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      {/* Fixed height, so the card doesn't resize from stop to stop. */}
      <div className="h-[356px] overflow-hidden sm:h-[236px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={place.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex h-full flex-col gap-3 px-4 pt-2 pb-3 sm:flex-row sm:gap-4"
          >
            <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl bg-surface-2 sm:h-full sm:w-72">
              <motion.img
                src={place.picture}
                alt={place.name}
                className="absolute inset-0 size-full object-cover"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: STOP_MS / 1000, ease: "linear" }}
              />
              <PhotoCredit credit={place.credit} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <p className="eyebrow">
                Stop {stop + 1} of {TOUR_STOPS.length} · {place.category}
              </p>
              <h2 className="text-xl leading-tight font-bold">{place.name}</h2>
              <div className="min-h-0 flex-1">
                <p className="line-clamp-3 text-sm sm:line-clamp-5 leading-relaxed text-muted">{place.description}</p>
              </div>
              <WeatherRow position={place.position} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1 border-t border-line px-3 py-2">
        <IconButton label="Previous stop" size="sm" onClick={() => goTo(stop - 1)}>
          <ArrowLeft size={16} />
        </IconButton>
        <IconButton label={playing ? "Pause" : "Play"} size="sm" onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </IconButton>
        <IconButton label="Next stop" size="sm" onClick={() => goTo(stop + 1)}>
          <ArrowRight size={16} />
        </IconButton>
        <a
          href={place.link}
          target="_blank"
          rel="noreferrer"
          className="ml-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
        >
          Read more <ExternalLink size={12} />
        </a>
        <button
          type="button"
          onClick={exit}
          className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-muted hover:bg-surface-2 hover:text-fg"
        >
          <X size={14} /> End tour
        </button>
      </div>
    </motion.section>
  );
}
