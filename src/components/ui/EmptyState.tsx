import type { ReactNode } from "react";
import { LottieAnimation, type LottieName } from "./LottieAnimation";

interface EmptyStateProps {
  animation?: LottieName;
  title: string;
  description: ReactNode;
}

export function EmptyState({ animation = "radar", title, description }: EmptyStateProps) {
  return (
    <div className="flex animate-fade-in flex-col items-center rounded-2xl border border-dashed border-line px-4 py-5 text-center">
      <LottieAnimation name={animation} className="size-24" />
      <p className="mt-1 text-sm font-medium">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>
    </div>
  );
}
