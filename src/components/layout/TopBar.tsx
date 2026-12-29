import { CircleHelp, Play, Presentation, Search } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { Kbd } from "@/components/ui/Kbd";
import { useExperienceStore } from "@/store/experienceStore";
import { useHelpStore } from "@/store/helpStore";
import { useUiStore } from "@/store/uiStore";
import { BrandMark } from "./BrandMark";
import { NavPills } from "./NavPills";
import { ThemeToggle } from "./ThemeToggle";

const REPO_URL = "https://github.com/shahnawaz-pabon/awesome-gis";
const SITE_URL = "https://shahnawaz-pabon.github.io/";

/** Top bar in the style of the portfolio site: brand, section pills and global actions. */
export function TopBar() {
  const setPresentation = useUiStore((s) => s.setPresentation);
  const setPaletteOpen = useUiStore((s) => s.setPaletteOpen);
  const openHelp = useHelpStore((s) => s.openHelp);
  const startTour = useExperienceStore((s) => s.startTour);

  return (
    <header className="no-print relative z-[1100] flex h-16 shrink-0 items-center gap-3 bg-surface px-3 backdrop-blur-xl sm:px-4">
      <a href={SITE_URL} title="By Md. Shahnawaz Hossan" className="group flex items-center gap-2.5">
        <BrandMark />
        <span className="hidden leading-tight whitespace-nowrap sm:block">
          <span className="wordmark block text-[15px] font-bold tracking-wide">AWESOME GIS</span>
          <span className="block text-xs text-muted">Bangladesh, layer by layer</span>
        </span>
      </a>

      <nav aria-label="Sections" className="mx-auto hidden lg:block">
        <NavPills id="nav-top" />
      </nav>

      <div className="ml-auto flex items-center gap-1 lg:ml-0">
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="flex h-10 items-center gap-2 rounded-full border border-line bg-surface-2/70 px-3 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <Search size={16} />
          <span className="hidden xl:inline">Search or run…</span>
          <span className="hidden sm:inline">
            <Kbd>Ctrl K</Kbd>
          </span>
        </button>
        <button
          type="button"
          onClick={startTour}
          className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-spotlight transition-colors hover:bg-spotlight/10"
        >
          <Play size={15} fill="currentColor" /> Tour
        </button>
        <IconButton label="User guide (?)" onClick={() => openHelp()}>
          <CircleHelp size={18} />
        </IconButton>
        <IconButton label="Presentation mode (F)" className="hidden sm:grid" onClick={() => setPresentation(true)}>
          <Presentation size={18} />
        </IconButton>
        <ThemeToggle />
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          title="Source on GitHub"
          aria-label="Source on GitHub"
          className="hidden size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg sm:grid"
        >
          <GitHubMark />
        </a>
      </div>
      <div className="hairline absolute inset-x-0 bottom-0" />
    </header>
  );
}

const GitHubMark = () => (
  <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
  </svg>
);
