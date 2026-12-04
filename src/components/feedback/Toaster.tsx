import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { useToastStore } from "@/store/toastStore";

const icons = {
  success: <CircleCheck size={16} className="text-success" />,
  info: <Info size={16} className="text-accent" />,
  error: <CircleAlert size={16} className="text-danger" />,
};

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);
  return (
    <div className="no-print pointer-events-none fixed bottom-16 left-1/2 z-[4000] flex -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button
            key={t.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            onClick={() => dismiss(t.id)}
            className="glass pointer-events-auto flex items-center gap-2 rounded-full bg-surface-solid px-4 py-2 text-sm font-medium"
          >
            {icons[t.tone]}
            {t.message}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
