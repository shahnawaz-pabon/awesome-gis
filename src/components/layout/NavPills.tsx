import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/store/uiStore";
import { NAV_ITEMS } from "./navigation";

/** Section switcher: pills in the top bar, or a tab bar on small screens. */
export function NavPills({ id, stacked, className }: { id: string; stacked?: boolean; className?: string }) {
  const activePanel = useUiStore((s) => s.activePanel);
  const panelOpen = useUiStore((s) => s.panelOpen);
  const openPanel = useUiStore((s) => s.openPanel);
  return (
    <ul className={cn("flex items-center gap-0.5 border border-line bg-surface-2/70 p-1", stacked ? "rounded-3xl" : "rounded-full", className)}>
      {NAV_ITEMS.map((item) => {
        const active = panelOpen && activePanel === item.id;
        return (
          <li key={item.id} className="flex-1">
            <button
              type="button"
              title={`${item.description} (${item.shortcut})`}
              aria-pressed={active}
              onClick={() => openPanel(item.id)}
              className={cn(
                "relative flex w-full items-center justify-center font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                stacked ? "flex-col gap-0.5 rounded-[20px] py-1.5 text-[11px]" : "gap-1.5 rounded-full px-3.5 py-1.5 text-sm",
                active ? "text-accent-fg" : "text-muted hover:text-accent"
              )}
            >
              {active && (
                <motion.span
                  layoutId={id}
                  className="absolute inset-0 rounded-[inherit] bg-accent shadow-sm"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                />
              )}
              <item.icon size={stacked ? 18 : 15} className="relative" />
              <span className="relative">{item.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
