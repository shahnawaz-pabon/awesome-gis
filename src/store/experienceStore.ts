import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_CENTER, DEFAULT_ZOOM } from "@/config/map";
import { TOUR_STOPS } from "@/data/tour";
import { pickRounds } from "@/lib/quiz";
import { useDataStore } from "./dataStore";
import { useDrawStore } from "./drawStore";
import { useMapStore } from "./mapStore";
import { toast } from "./toastStore";
import { useToolStore } from "./toolStore";
import { useUiStore } from "./uiStore";

interface ExperienceState {
  /** Full-map experiences. They replace the normal layers and exclude analysis tools. */
  mode: "tour" | "quiz" | null;
  stop: number;
  playing: boolean;
  rounds: string[];
  round: number;
  score: number;
  /** District clicked in the current round. */
  answer: string | null;
  best: number;
  startTour: () => void;
  goTo: (stop: number) => void;
  setPlaying: (playing: boolean) => void;
  startQuiz: () => void;
  answerQuiz: (district: string) => void;
  nextRound: () => void;
  exit: () => void;
}

let reopenPanel = false;

/** Clears the stage: no tool, no shape edit, no popup, panel tucked away. */
function clearStage(alreadyRunning: boolean) {
  const ui = useUiStore.getState();
  useToolStore.setState({ activeTool: null, drawShape: null });
  useDrawStore.getState().cancelEdit();
  useMapStore.getState().map?.closePopup();
  if (!alreadyRunning) reopenPanel = ui.panelOpen;
  ui.setPanelOpen(false);
  ui.setPresentation(false);
}

const home = () => useMapStore.getState().map?.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 1.2 });

export const useExperienceStore = create<ExperienceState>()(
  persist(
    (set, get) => ({
      mode: null,
      stop: 0,
      playing: true,
      rounds: [],
      round: 0,
      score: 0,
      answer: null,
      best: 0,

      startTour: () => {
        clearStage(get().mode !== null);
        set({ mode: "tour", stop: 0, playing: true });
      },
      goTo: (stop) => set({ stop: (stop + TOUR_STOPS.length) % TOUR_STOPS.length }),
      setPlaying: (playing) => set({ playing }),

      startQuiz: () => {
        const districts = useDataStore.getState().districts;
        if (!districts) return toast("District boundaries are still loading", "info");
        clearStage(get().mode !== null);
        set({ mode: "quiz", rounds: pickRounds(districts.features.map((f) => f.properties.district)), round: 0, score: 0, answer: null });
      },
      answerQuiz: (district) => {
        const { rounds, round, answer, score } = get();
        if (answer || round >= rounds.length) return;
        set({ answer: district, score: score + (district === rounds[round] ? 1 : 0) });
      },
      nextRound: () => {
        const { round, score, best } = get();
        set({ round: round + 1, answer: null, best: Math.max(best, score) });
      },

      exit: () => {
        if (!get().mode) return;
        set({ mode: null, answer: null });
        home();
        if (reopenPanel) useUiStore.getState().setPanelOpen(true);
      },
    }),
    { name: "awesome-gis:quiz", partialize: (s) => ({ best: s.best }) }
  )
);

// Picking a tool, or starting to edit a shape, ends a running tour or quiz.
useToolStore.subscribe((s) => {
  if (s.activeTool) useExperienceStore.getState().exit();
});
useDrawStore.subscribe((s) => {
  if (s.editingId) useExperienceStore.getState().exit();
});
