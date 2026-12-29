import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "./IconButton";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: "md" | "lg";
  className?: string;
}

const widths = { md: "max-w-md", lg: "max-w-4xl" };

/** Animated, backdrop-dismissable dialog shell shared by Print and Help. */
export function Modal({ open, onClose, title, description, children, footer, size = "md", className }: ModalProps) {
  const titleId = useId();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="no-print fixed inset-0 z-[3000] grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/45 p-3 backdrop-blur-sm sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn("glass flex max-h-[90dvh] w-full flex-col rounded-3xl bg-surface-solid p-4 sm:p-6", widths[size], className)}
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10, opacity: 0 }}
            transition={{ type: "spring", bounce: 0.25, duration: 0.45 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex shrink-0 items-start justify-between gap-4">
              <div>
                <h2 id={titleId} className="text-xl font-bold">
                  {title}
                </h2>
                {description && <p className="text-xs text-muted">{description}</p>}
              </div>
              <IconButton label="Close" size="sm" onClick={onClose}>
                <X size={16} />
              </IconButton>
            </div>
            <div className="min-h-0 flex-1">{children}</div>
            {footer && <div className="mt-6 shrink-0">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
