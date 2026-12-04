import { LayerGroup } from "react-leaflet";
import { cities } from "@/data/datasets";
import { formatCompact, formatNumber } from "@/lib/format";
import { createPinIcon } from "../markers";
import { PoiMarker } from "../PoiMarker";
import { PoiPopup } from "../popups/PoiPopup";

const maxPopulation = Math.max(...cities.map((c) => c.population));

/** Pin size grows with the square root of population (area-proportional). */
const scaleFor = (population: number) => 0.85 + 0.55 * Math.sqrt(population / maxPopulation);

const capitalLabel = { primary: "National capital", admin: "Division capital", minor: "District town", "": "City" };

export function CitiesLayer({ opacity }: { opacity: number }) {
  return (
    <LayerGroup>
      {cities.map((city) => (
        <PoiMarker
          key={city.id}
          poi={city}
          icon={createPinIcon("city", scaleFor(city.population))}
          opacity={opacity}
          popup={
            <PoiPopup
              poi={city}
              badge={capitalLabel[city.capital] ?? "City"}
              details={[
                { label: "Metro population", value: formatNumber(city.population) },
                { label: "City proper", value: formatCompact(city.populationProper) },
              ]}
            />
          }
        />
      ))}
    </LayerGroup>
  );
}
