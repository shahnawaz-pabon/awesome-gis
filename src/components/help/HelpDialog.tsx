import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Lightbulb } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Kbd } from "@/components/ui/Kbd";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";
import { useHelpStore } from "@/store/helpStore";
import { GUIDE_TOPICS, guideTopic, SHORTCUTS } from "./guide";
import { runGuideAction } from "./runGuideAction";
import { StepList } from "./StepList";

/** User guide: topic list + step-by-step instructions. Opens on first visit. */
export function HelpDialog() {
  const { open, topic, seen, openHelp, closeHelp, setTopic } = useHelpStore();
  const current = guideTopic(topic);
  const index = GUIDE_TOPICS.indexOf(current);
  const next = GUIDE_TOPICS[index + 1];

  // First visit: the splash screen sits above the dialog until data has loaded.
  useEffect(() => {
    if (!seen) openHelp("start");
  }, [seen, openHelp]);

  const tryIt = () => {
    if (!current.action) return;
    closeHelp();
    runGuideAction(current.action);
  };

  return (
    <Modal
      open={open}
      onClose={closeHelp}
      title={seen ? "User guide" : "Welcome to Awesome GIS"}
      description="Step-by-step instructions for every feature."
      size="lg"
    >
      <div className="flex h-full min-h-0 flex-col gap-4 md:flex-row">
        <nav className="scrollbar-thin -mx-1 flex shrink-0 gap-1 overflow-x-auto px-1 pb-1 md:w-52 md:flex-col md:overflow-y-auto md:pb-0">
          {GUIDE_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTopic(t.id)}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors",
                t.id === current.id ? "bg-accent/12 font-medium text-accent" : "text-muted hover:bg-surface-2 hover:text-fg"
              )}
            >
              <t.icon size={16} className="shrink-0" />
              <span className="whitespace-nowrap">{t.title}</span>
            </button>
          ))}
        </nav>

        <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto md:max-h-[60dvh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-accent/12 text-accent">
                  <current.icon size={20} />
                </span>
                <div>
                  <h3 className="font-semibold">{current.title}</h3>
                  <p className="text-xs text-muted">{current.summary}</p>
                </div>
              </div>

              <StepList steps={current.steps} />

              {current.tip && (
                <p className="flex items-start gap-2 rounded-xl bg-surface-2/70 p-3 text-xs text-muted">
                  <Lightbulb size={14} className="mt-px shrink-0 text-warning" />
                  {current.tip}
                </p>
              )}

              {current.id === "start" && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold tracking-wide text-muted uppercase">Keyboard shortcuts</h4>
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {SHORTCUTS.map((s) => (
                      <li key={s.action} className="flex items-center gap-2 text-xs">
                        <span className="flex shrink-0 gap-0.5">
                          {s.keys.map((k) => (
                            <Kbd key={k}>{k}</Kbd>
                          ))}
                        </span>
                        <span className="text-muted">{s.action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                {current.action && (
                  <Button variant="primary" size="sm" onClick={tryIt}>
                    Try it now
                  </Button>
                )}
                {next ? (
                  <Button size="sm" icon={<ArrowRight size={13} />} onClick={() => setTopic(next.id)}>
                    Next: {next.title}
                  </Button>
                ) : (
                  <Button size="sm" onClick={closeHelp}>
                    Start exploring
                  </Button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Modal>
  );
}
