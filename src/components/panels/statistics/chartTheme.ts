import { useIsDark } from "@/hooks/useIsDark";

/** Chart tokens: one validated series hue per mode plus recessive text/grid inks. */
export function useChartTheme() {
  const dark = useIsDark();
  return dark
    ? { series: "#2dd4bf", text: "#9c9c9c", grid: "rgb(148 163 184 / 0.12)", cursor: "rgb(148 163 184 / 0.10)" }
    : { series: "#0d9488", text: "#666666", grid: "rgb(15 23 42 / 0.06)", cursor: "rgb(15 23 42 / 0.05)" };
}
