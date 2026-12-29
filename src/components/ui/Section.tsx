import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

/** Titled group inside a side panel. */
export function Section({ title, action, children }: SectionProps) {
  return (
    <section className="space-y-3">
      <header className="flex items-center justify-between">
        <h3 className="eyebrow">{title}</h3>
        {action}
      </header>
      {children}
    </section>
  );
}
