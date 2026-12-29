import type { LottieRefCurrentProps } from "lottie-react";
import { useReducedMotion } from "motion/react";
import { lazy, Suspense, useRef } from "react";
import chart from "@/assets/lottie/chart.json";
import compass from "@/assets/lottie/compass.json";
import layers from "@/assets/lottie/layers.json";
import logo from "@/assets/lottie/logo.json";
import pen from "@/assets/lottie/pen.json";
import pin from "@/assets/lottie/pin.json";
import print from "@/assets/lottie/print.json";
import radar from "@/assets/lottie/radar.json";
import route from "@/assets/lottie/route.json";
import trophy from "@/assets/lottie/trophy.json";
import cloud from "@/assets/lottie/weather-cloud.json";
import fog from "@/assets/lottie/weather-fog.json";
import moon from "@/assets/lottie/weather-moon.json";
import partly from "@/assets/lottie/weather-partly.json";
import rain from "@/assets/lottie/weather-rain.json";
import storm from "@/assets/lottie/weather-storm.json";
import sun from "@/assets/lottie/weather-sun.json";

const animations = {
  chart,
  compass,
  layers,
  logo,
  pen,
  pin,
  print,
  radar,
  route,
  trophy,
  "weather-cloud": cloud,
  "weather-fog": fog,
  "weather-moon": moon,
  "weather-partly": partly,
  "weather-rain": rain,
  "weather-storm": storm,
  "weather-sun": sun,
} as const;
export type LottieName = keyof typeof animations;

/** Point in the timeline where the artwork is complete, shown when motion is reduced. */
const STILL = 0.7;

// lottie-web is fairly heavy, so it is split into its own chunk.
const Lottie = lazy(() => import("lottie-react"));

interface LottieAnimationProps {
  name: LottieName;
  className?: string;
  loop?: boolean;
}

export function LottieAnimation({ name, className, loop = true }: LottieAnimationProps) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<LottieRefCurrentProps>(null);
  const data = animations[name];
  return (
    <Suspense fallback={<div className={className} />}>
      <Lottie
        key={`${name}-${reduced}`}
        lottieRef={ref}
        animationData={data}
        loop={loop}
        autoplay={!reduced}
        onDOMLoaded={() => reduced && ref.current?.goToAndStop(Math.round(data.op * STILL), true)}
        className={className}
        aria-hidden
      />
    </Suspense>
  );
}
