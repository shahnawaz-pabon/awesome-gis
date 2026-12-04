import type { ReactNode } from "react";
import { AnimatedNumber } from "./AnimatedNumber";

interface StatTileProps {
  label: string;
  value: number;
  icon: ReactNode;
  format?: (value: number) => string;
  hint?: string;
  tone?: string;
}

export function StatTile({ label, value, icon, format, hint, tone = "var(--accent)" }: StatTileProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface-2/50 p-3.5 transition-transform hover:-translate-y-0.5">
      <div
        className="absolute -top-6 -right-6 size-20 rounded-full opacity-15 blur-xl transition-opacity group-hover:opacity-30"
        style={{ background: tone }}
      />
      <div className="mb-2 grid size-8 place-items-center rounded-lg" style={{ background: `color-mix(in oklab, ${tone} 15%, transparent)`, color: tone }}>
        {icon}
      </div>
      <div className="text-xl font-semibold tracking-tight tabular-nums">
        <AnimatedNumber value={value} format={format} />
      </div>
      <div className="text-xs text-muted">{label}</div>
      {hint && <div className="mt-1 text-[10px] text-muted/80">{hint}</div>}
    </div>
  );
}
