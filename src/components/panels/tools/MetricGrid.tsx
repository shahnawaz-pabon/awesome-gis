import type { ReactNode } from "react";

/** Row of small labelled metrics shown at the top of tool results. */
export function MetricGrid({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map((m) => (
        <div key={m.label} className="rounded-xl bg-surface-2/60 px-2.5 py-2">
          <div className="text-[10px] tracking-wide text-muted uppercase">{m.label}</div>
          <div className="truncate font-mono text-sm font-semibold">{m.value}</div>
        </div>
      ))}
    </div>
  );
}
