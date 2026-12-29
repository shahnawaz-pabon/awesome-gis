import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const sizes = { sm: "size-8 rounded-full", md: "size-10 rounded-full", lg: "size-11 rounded-full" };

/** Square icon-only button; `label` doubles as tooltip and accessible name. */
export function IconButton({ label, active, size = "md", className, children, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "grid shrink-0 place-items-center transition-all duration-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-accent",
        active ? "bg-accent text-accent-fg shadow-lg shadow-accent/30" : "text-muted hover:bg-surface-2 hover:text-fg",
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
