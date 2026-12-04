import { motion } from "motion/react";
import { CircleHelp, MapPinned, Presentation } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/cn";
import { useHelpStore } from "@/store/helpStore";
import { useUiStore } from "@/store/uiStore";
import { NAV_ITEMS } from "./navigation";
import { ThemeToggle } from "./ThemeToggle";

const REPO_URL = "https://github.com/shahnawaz-pabon/awesome-gis";

/** Vertical activity rail: brand, section switcher and global actions. */
export function Sidebar() {
  const activePanel = useUiStore((s) => s.activePanel);
  const panelOpen = useUiStore((s) => s.panelOpen);
  const openPanel = useUiStore((s) => s.openPanel);
  const setPresentation = useUiStore((s) => s.setPresentation);
  const openHelp = useHelpStore((s) => s.openHelp);

  return (
    <nav className="glass no-print z-[1100] flex w-16 shrink-0 flex-col items-center gap-2 rounded-none border-y-0 border-l-0 py-4">
      <div
        className="mb-4 grid size-10 place-items-center rounded-2xl bg-accent text-accent-fg shadow-md shadow-accent/20"
        title="Awesome GIS"
      >
        <MapPinned size={20} />
      </div>

      <ul className="flex flex-col gap-1.5">
        {NAV_ITEMS.map((item) => {
          const active = panelOpen && activePanel === item.id;
          return (
            <li key={item.id} className="relative">
              {active && (
                <motion.span
                  layoutId="rail-indicator"
                  className="absolute top-2 -left-3 h-6 w-1 rounded-r-full bg-accent"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                />
              )}
              <IconButton
                label={`${item.label} (${item.shortcut})`}
                active={active}
                onClick={() => openPanel(item.id)}
                className={cn(!active && activePanel === item.id && "text-accent")}
              >
                <item.icon size={19} />
              </IconButton>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-col items-center gap-1.5">
        <IconButton label="User guide (?)" onClick={() => openHelp()}>
          <CircleHelp size={19} />
        </IconButton>
        <IconButton label="Presentation mode (F)" onClick={() => setPresentation(true)}>
          <Presentation size={19} />
        </IconButton>
        <ThemeToggle />
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          title="Source on GitHub"
          aria-label="Source on GitHub"
          className="grid size-10 place-items-center rounded-xl text-muted transition-colors hover:bg-surface-2 hover:text-fg"
        >
          <GitHubMark />
        </a>
      </div>
    </nav>
  );
}

const GitHubMark = () => (
  <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
  </svg>
);
