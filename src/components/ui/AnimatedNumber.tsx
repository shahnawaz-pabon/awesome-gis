import { animate, useMotionValue, useTransform, motion } from "motion/react";
import { useEffect } from "react";
import { formatNumber } from "@/lib/format";

interface AnimatedNumberProps {
  value: number;
  format?: (value: number) => string;
}

/** Counts up/down to the target value whenever it changes. */
export function AnimatedNumber({ value, format = formatNumber }: AnimatedNumberProps) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => format(v));

  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [mv, value]);

  return <motion.span>{text}</motion.span>;
}
