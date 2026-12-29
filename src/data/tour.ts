import type { Place } from "@/types/geo";
import { places } from "./places";

/** Tour order: a loop from the old capital through the south, north and east to the sea. */
const ORDER = [
  "sonargaon",
  "lalbagh-fort",
  "ahsan-manzil",
  "sixty-dome-mosque",
  "sundarbans",
  "paharpur",
  "mahasthangarh",
  "ratargul",
  "coxs-bazar",
];

/** Landscapes need a wider view than monuments. */
const ZOOM: Record<string, number> = { sundarbans: 11, "coxs-bazar": 13, ratargul: 14 };

export const TOUR_STOPS: (Place & { zoom: number })[] = ORDER.flatMap((id) => {
  const place = places.find((p) => p.id === id);
  return place ? [{ ...place, zoom: ZOOM[id] ?? 16 }] : [];
});
