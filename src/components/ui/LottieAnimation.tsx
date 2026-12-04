import { lazy, Suspense } from "react";
import pin from "@/assets/lottie/pin.json";
import radar from "@/assets/lottie/radar.json";

const animations = { pin, radar } as const;
export type LottieName = keyof typeof animations;

// lottie-web is fairly heavy, so it is split into its own chunk.
const Lottie = lazy(() => import("lottie-react"));

interface LottieAnimationProps {
  name: LottieName;
  className?: string;
  loop?: boolean;
}

export function LottieAnimation({ name, className, loop = true }: LottieAnimationProps) {
  return (
    <Suspense fallback={<div className={className} />}>
      <Lottie animationData={animations[name]} loop={loop} className={className} aria-hidden />
    </Suspense>
  );
}
