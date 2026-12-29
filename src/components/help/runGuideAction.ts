import { useToolStore } from "@/store/toolStore";
import { useUiStore } from "@/store/uiStore";
import { useExperienceStore } from "@/store/experienceStore";
import type { GuideAction } from "./guide";

/** Runs a guide topic's "Try it" action: opens the panel, tool or print dialog. */
export function runGuideAction(action: GuideAction) {
  const ui = useUiStore.getState();
  if (action.kind === "tour") return useExperienceStore.getState().startTour();
  if (action.kind === "quiz") return useExperienceStore.getState().startQuiz();
  if (action.kind === "print") {
    ui.setPrintDialogOpen(true);
    return;
  }
  if (action.kind === "panel") {
    if (ui.activePanel !== action.panel || !ui.panelOpen) ui.openPanel(action.panel);
    return;
  }
  if (ui.activePanel !== "tools" || !ui.panelOpen) ui.openPanel("tools");
  if (useToolStore.getState().activeTool !== action.tool) useToolStore.getState().setActiveTool(action.tool);
}
