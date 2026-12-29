import { useUiStore } from "@/store/uiStore";
import { MapStage } from "./MapStage";
import { NavPills } from "./NavPills";
import { SidePanel } from "./SidePanel";
import { TopBar } from "./TopBar";

/**
 * Top-level layout: top bar above a panel card and the framed map.
 * Don't animate transforms here: the print sheet is position:fixed inside it.
 */
export function AppShell() {
  const presentation = useUiStore((s) => s.presentation);
  return (
    <div className="print-area washes fixed inset-0 flex flex-col">
      {!presentation && <TopBar />}
      <div className={presentation ? "relative flex min-h-0 flex-1" : "relative m-3 flex min-h-0 flex-1"}>
        {!presentation && <SidePanel />}
        <MapStage />
      </div>
      {!presentation && (
        <nav aria-label="Sections" className="no-print z-[1100] px-3 pb-3 lg:hidden">
          <NavPills id="nav-bottom" stacked className="bg-surface-solid" />
        </nav>
      )}
    </div>
  );
}
