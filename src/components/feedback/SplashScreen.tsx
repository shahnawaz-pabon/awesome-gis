import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LottieAnimation } from "@/components/ui/LottieAnimation";
import { useDataStore } from "@/store/dataStore";

const MIN_DURATION_MS = 1900;

/** Branded loading screen shown until the large datasets arrive. */
export function SplashScreen() {
  const status = useDataStore((s) => s.status);
  const [minElapsed, setMinElapsed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMinElapsed(true), MIN_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  const visible = !minElapsed || status === "loading" || status === "idle";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="no-print fixed inset-0 z-[5000] grid place-items-center washes"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <LottieAnimation name="layers" className="size-52" />
            <h1 className="wordmark text-4xl font-bold tracking-tight">
              AWESOME GIS
            </h1>
            <p className="mt-1 text-sm text-muted">Mapping Bangladesh, layer by layer</p>
            <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
