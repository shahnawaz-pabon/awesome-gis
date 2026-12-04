import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GuideTopicId } from "@/components/help/guide";

interface HelpState {
  open: boolean;
  topic: GuideTopicId;
  /** Set once the user has closed the guide, so it doesn't auto-open again. */
  seen: boolean;
  openHelp: (topic?: GuideTopicId) => void;
  closeHelp: () => void;
  setTopic: (topic: GuideTopicId) => void;
}

export const useHelpStore = create<HelpState>()(
  persist(
    (set) => ({
      open: false,
      topic: "start",
      seen: false,
      openHelp: (topic) => set((s) => ({ open: true, topic: topic ?? s.topic })),
      closeHelp: () => set({ open: false, seen: true }),
      setTopic: (topic) => set({ topic }),
    }),
    { name: "awesome-gis:help", partialize: (s) => ({ seen: s.seen }) }
  )
);
