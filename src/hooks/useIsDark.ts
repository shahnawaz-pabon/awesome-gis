import { useEffect, useSyncExternalStore } from "react";
import { resolveIsDark, useThemeStore } from "@/store/themeStore";

const query = () => window.matchMedia("(prefers-color-scheme: dark)");
const subscribe = (cb: () => void) => {
  const mq = query();
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Resolved dark/light flag that also reacts to OS theme changes in "system" mode. */
export function useIsDark(): boolean {
  const mode = useThemeStore((s) => s.mode);
  const systemDark = useSyncExternalStore(subscribe, () => query().matches);
  return mode === "dark" || (mode === "system" && systemDark);
}

/** Mirrors the resolved theme onto <html class="dark">; mount once at the root. */
export function useApplyTheme() {
  const isDark = useIsDark();
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#0b1220" : "#f1f5f9");
  }, [isDark]);
  return isDark;
}

export { resolveIsDark };
