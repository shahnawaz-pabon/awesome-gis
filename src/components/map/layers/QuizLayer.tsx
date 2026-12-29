import type { Feature, Geometry } from "geojson";
import type { Layer, Path, PathOptions } from "leaflet";
import { useCallback, useEffect } from "react";
import { useMap } from "react-leaflet";
import { COUNTRY_BOUNDS } from "@/config/map";
import { QUIZ_COLORS } from "@/config/palette";
import { useDataStore } from "@/store/dataStore";
import { useExperienceStore } from "@/store/experienceStore";
import type { DistrictProps } from "@/types/geo";
import { AreaGeoJSON } from "./AreaGeoJSON";

const paint = (color: string, fillOpacity: number, weight = 1): PathOptions => ({ color, fillColor: color, fillOpacity, weight, opacity: 0.8 });
/** Space taken by the quiz card, and the side panel's closing animation to wait for. */
const CARD = { width: 480, height: 170 };
const SETTLE_MS = 450;

const idle = paint(QUIZ_COLORS.idle, 0.14);

/** Unlabelled districts; a click answers the current quiz round. */
export function QuizLayer() {
  const map = useMap();
  const data = useDataStore((s) => s.districts);
  const answer = useExperienceStore((s) => s.answer);
  const target = useExperienceStore((s) => s.rounds[s.round]);

  // Keep every district clear of the quiz card: beside it, or below it on narrow maps.
  useEffect(() => {
    const timer = setTimeout(() => {
      const beside = map.getSize().x >= CARD.width * 2;
      map.flyToBounds(COUNTRY_BOUNDS, {
        paddingTopLeft: beside ? [CARD.width, 20] : [10, CARD.height],
        paddingBottomRight: beside ? [70, 20] : [10, 30],
        duration: 1.2,
      });
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  }, [map]);

  const style = useCallback(
    (f?: Feature<Geometry, DistrictProps>) => {
      if (!answer || !f) return idle;
      if (f.properties.district === target) return paint(QUIZ_COLORS.correct, 0.6, 2.5);
      if (f.properties.district === answer) return paint(QUIZ_COLORS.wrong, 0.55, 2.5);
      return idle;
    },
    [answer, target]
  );

  if (!data) return null;

  const onEachFeature = (feature: Feature<Geometry, DistrictProps>, layer: Layer) => {
    const path = layer as Path;
    const open = () => !useExperienceStore.getState().answer;
    path.on({
      mouseover: () => open() && path.setStyle(paint(QUIZ_COLORS.idle, 0.4, 2)),
      mouseout: () => open() && path.setStyle(idle),
      click: () => useExperienceStore.getState().answerQuiz(feature.properties.district),
    });
  };

  return <AreaGeoJSON id="districts" data={data} style={style as never} onEachFeature={onEachFeature} />;
}
