import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, CircleHelp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { guideTopic, type GuideTopicId } from "./guide";
import { StepList } from "./StepList";

/** Collapsible "How to use" box that reuses the guide's steps for one topic. */
export function HowTo({ topic, defaultOpen = false }: { topic: GuideTopicId; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const { steps } = guideTopic(topic);
  return (
    <div className="rounded-2xl border border-line bg-surface-2/40">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-medium text-muted hover:text-fg"
      >
        <CircleHelp size={14} className="text-accent" />
        <span className="flex-1">How to use</span>
        <ChevronDown size={14} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3">
              <StepList steps={steps} compact />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
