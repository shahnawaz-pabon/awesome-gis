import { cn } from "@/lib/cn";

/** Numbered instructions with accent step badges. */
export function StepList({ steps, compact }: { steps: string[]; compact?: boolean }) {
  return (
    <ol className={cn("space-y-2.5", compact && "space-y-2")}>
      {steps.map((step, i) => (
        <li key={step} className={cn("flex gap-3 text-sm", compact && "gap-2.5 text-xs")}>
          <span
            className={cn(
              "grid shrink-0 place-items-center rounded-full bg-accent/12 font-mono font-semibold text-accent",
              compact ? "size-5 text-[10px]" : "size-6 text-[11px]"
            )}
          >
            {i + 1}
          </span>
          <span className="pt-0.5 leading-relaxed">{step}</span>
        </li>
      ))}
    </ol>
  );
}
