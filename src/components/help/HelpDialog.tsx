import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Kbd } from "@/components/ui/Kbd";
import { LottieAnimation } from "@/components/ui/LottieAnimation";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";
import { useHelpStore } from "@/store/helpStore";
import { GUIDE_TOPICS, guideTopic, SHORTCUTS, type GuideTopic } from "./guide";
import { runGuideAction } from "./runGuideAction";
import { StepList } from "./StepList";

/**
 * User guide: topic list + step-by-step instructions. Opens on first visit.
 * The dialog has a fixed height and only the instructions scroll, so nothing
 * moves when the topic changes.
 */
export function HelpDialog() {
  const { open, topic, seen, openHelp, closeHelp, setTopic } = useHelpStore();
  const current = guideTopic(topic);
  const index = GUIDE_TOPICS.indexOf(current);
  const previous = GUIDE_TOPICS[index - 1];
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
      className="h-[min(660px,92dvh)]"
    >
      <div className="flex h-full min-h-0 flex-col gap-4 md:flex-row md:gap-6">
        <TopicNav current={current} onSelect={setTopic} />

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable]" key={current.id}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="space-y-5 pr-1 pb-4">
              <Topic topic={current} />
            </motion.div>
          </div>

          <div className="flex shrink-0 items-center gap-2 border-t border-line pt-3">
            <span className="mr-auto font-mono text-xs text-muted">
              {index + 1} / {GUIDE_TOPICS.length}
            </span>
            <Button size="sm" icon={<ArrowLeft size={13} />} onClick={() => setTopic(previous.id)} disabled={!previous}>
              Back
            </Button>
            {current.action && (
              <Button size="sm" onClick={tryIt}>
                Try it now
              </Button>
            )}
            <Button size="sm" variant="primary" onClick={() => (next ? setTopic(next.id) : closeHelp())}>
              {next ? "Next" : "Start exploring"} <ArrowRight size={13} />
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function TopicNav({ current, onSelect }: { current: GuideTopic; onSelect: (id: GuideTopic["id"]) => void }) {
  const ref = useRef<HTMLElement>(null);

  // Scrolls the list itself; scrollIntoView could also scroll the page.
  useEffect(() => {
    const nav = ref.current;
    const active = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && active)
      nav.scrollTo({
        left: active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2,
        top: active.offsetTop - (nav.clientHeight - active.offsetHeight) / 2,
        behavior: "smooth",
      });
  }, [current]);

  return (
    <nav
      ref={ref}
      aria-label="Guide topics"
      className="scrollbar-thin relative flex shrink-0 gap-1 overflow-x-auto pb-1 md:w-52 md:flex-col md:overflow-x-hidden md:overflow-y-auto md:border-r md:border-line md:pr-3 md:pb-0"
    >
      {GUIDE_TOPICS.map((t) => {
        const active = t.id === current.id;
        return (
          <button
            key={t.id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onSelect(t.id)}
            className={cn(
              "relative flex shrink-0 items-center gap-2.5 rounded-full px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
              active ? "text-accent-fg" : "text-muted hover:text-accent"
            )}
          >
            {active && (
              <motion.span
                layoutId="guide-topic"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
              />
            )}
            <t.icon size={16} className="relative shrink-0" />
            <span className="relative whitespace-nowrap">{t.title}</span>
          </button>
        );
      })}
    </nav>
  );
}

function Topic({ topic }: { topic: GuideTopic }) {
  return (
    <>
      <header className="washes flex h-32 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-line pr-3 pl-5">
        <div>
          <h3 className="text-xl font-bold">{topic.title}</h3>
          <p className="text-sm text-muted">{topic.summary}</p>
        </div>
        <LottieAnimation name={topic.art} className="size-28 shrink-0" />
      </header>

      <StepList steps={topic.steps} />

      {topic.tip && (
        <p className="flex items-start gap-2 rounded-xl bg-surface-2/70 p-3 text-xs text-muted">
          <Lightbulb size={14} className="mt-px shrink-0 text-warning" />
          {topic.tip}
        </p>
      )}

      {topic.id === "start" && (
        <div className="space-y-2">
          <h4 className="eyebrow">Keyboard shortcuts</h4>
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
    </>
  );
}
