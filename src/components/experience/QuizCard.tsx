import { motion } from "motion/react";
import { ArrowRight, CircleCheck, CircleX, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { LottieAnimation } from "@/components/ui/LottieAnimation";
import { cn } from "@/lib/cn";
import { quizVerdict } from "@/lib/quiz";
import { useExperienceStore } from "@/store/experienceStore";

/** Find-the-district quiz: question, feedback and final score. */
export function QuizCard() {
  const { rounds, round, score, answer, best, nextRound, startQuiz, exit } = useExperienceStore();
  const target = rounds[round];
  const correct = answer === target;

  return (
    <motion.section
      aria-label="District quiz"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
      className="glass pointer-events-auto w-full max-w-md rounded-3xl bg-surface-solid p-4"
    >
      {target ? (
        <>
          <div className="flex items-center justify-between">
            <p className="eyebrow">
              Round {round + 1} of {rounds.length}
            </p>
            <span className="flex items-center gap-2 text-xs text-muted">
              Score <b className="font-mono text-base text-fg">{score}</b>
              <IconButton label="End quiz" size="sm" onClick={exit}>
                <X size={16} />
              </IconButton>
            </span>
          </div>
          <h2 className="text-lg">
            Where is <b className="wordmark text-xl">{target}</b>?
          </h2>
          {/* The answer row always takes the same space. */}
          <div className="mt-2 flex h-8 items-center justify-between gap-3 text-sm" aria-live="polite">
            {answer ? (
              <>
                <span className={cn("flex min-w-0 items-center gap-1.5 font-medium", correct ? "text-success" : "text-danger")}>
                  {correct ? <CircleCheck size={16} className="shrink-0" /> : <CircleX size={16} className="shrink-0" />}
                  <span className="truncate">{correct ? "Correct!" : `That's ${answer}. The answer is in green.`}</span>
                </span>
                <Button size="sm" variant="primary" icon={<ArrowRight size={14} />} onClick={nextRound} autoFocus>
                  {round + 1 < rounds.length ? "Next" : "Finish"}
                </Button>
              </>
            ) : (
              <span className="text-muted">Click the district on the map.</span>
            )}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center text-center">
          <LottieAnimation name="trophy" className="size-36" loop={false} />
          <h2 className="text-2xl font-bold">
            {score} out of {rounds.length}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {quizVerdict(score, rounds.length)} Your best is {best}.
          </p>
          <div className="mt-4 flex gap-2">
            <Button variant="primary" icon={<RotateCcw size={15} />} onClick={startQuiz}>
              Play again
            </Button>
            <Button onClick={exit}>Back to the map</Button>
          </div>
        </div>
      )}
    </motion.section>
  );
}
