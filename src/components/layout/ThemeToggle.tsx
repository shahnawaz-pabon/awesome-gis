import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { useIsDark } from "@/hooks/useIsDark";
import { useThemeStore } from "@/store/themeStore";

/** Sun/moon button with a rotating swap animation. */
export function ThemeToggle() {
  const isDark = useIsDark();
  const toggle = useThemeStore((s) => s.toggle);
  return (
    <IconButton label={isDark ? "Switch to light theme (T)" : "Switch to dark theme (T)"} onClick={toggle}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ rotate: -90, scale: 0, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {isDark ? <Moon size={19} /> : <Sun size={19} />}
        </motion.span>
      </AnimatePresence>
    </IconButton>
  );
}
