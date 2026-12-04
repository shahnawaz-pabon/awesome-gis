import { useEffect } from "react";
import { fetchRoute } from "@/lib/routing";
import { useRouteStore } from "@/store/routeStore";
import { useToolStore } from "@/store/toolStore";

const DEBOUNCE_MS = 350;

/**
 * Keeps routeStore in sync with the measure points while road mode is on.
 * Mount once (MeasureLayer does); panels read the store.
 */
export function useRouteSync() {
  const points = useToolStore((s) => s.measurePoints);
  const mode = useToolStore((s) => s.measureMode);
  const profile = useToolStore((s) => s.routeProfile);
  const setRoute = useRouteStore((s) => s.set);

  useEffect(() => {
    if (mode !== "road" || points.length < 2) {
      setRoute({ status: "idle", route: null, error: null });
      return;
    }
    const controller = new AbortController();
    setRoute({ status: "loading", error: null });
    const timer = window.setTimeout(() => {
      fetchRoute(
        points.map((p) => p.position),
        profile,
        controller.signal
      )
        .then((route) => setRoute({ status: "ready", route, error: null }))
        .catch((err: unknown) => {
          if (controller.signal.aborted) return;
          setRoute({ status: "error", route: null, error: err instanceof Error ? err.message : "Routing failed" });
        });
    }, DEBOUNCE_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [points, mode, profile, setRoute]);
}
