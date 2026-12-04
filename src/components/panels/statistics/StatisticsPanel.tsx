import { Building2, Eye, Flag, Landmark, Map as MapIcon, Users, Waves } from "lucide-react";
import { useMemo } from "react";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { StatTile } from "@/components/ui/StatTile";
import { cities, divisionAliases, divisions, places } from "@/data/datasets";
import { BRAND, OVERLAY_COLORS } from "@/config/palette";
import { useViewportStats } from "@/hooks/useViewportStats";
import { featureMetrics, totalLengthKm } from "@/lib/geo";
import { formatArea, formatCompact, formatDistance, formatNumber } from "@/lib/format";
import { useDataStore } from "@/store/dataStore";
import { useDrawStore } from "@/store/drawStore";
import { useMapStore } from "@/store/mapStore";
import { HBarChart, type BarDatum } from "./HBarChart";

export function StatisticsPanel() {
  const upazilas = useDataStore((s) => s.upazilas);
  const rivers = useDataStore((s) => s.rivers);
  const drawn = useDrawStore((s) => s.features);
  const flyTo = useMapStore((s) => s.flyTo);
  const inView = useViewportStats();

  const riverKm = useMemo(() => (rivers ? totalLengthKm(rivers) : 0), [rivers]);

  const upazilasByDivision = useMemo<BarDatum[]>(() => {
    if (!upazilas) return [];
    const counts = new Map<string, number>();
    upazilas.features.forEach((f) => {
      const name = divisionAliases[f.properties.NAME_1] ?? f.properties.NAME_1;
      counts.set(name, (counts.get(name) ?? 0) + 1);
    });
    return [...counts].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
  }, [upazilas]);

  const cityPopulation = useMemo<BarDatum[]>(
    () => [...cities].sort((a, b) => b.population - a.population).map((c) => ({ id: c.id, label: c.name, value: c.population })),
    []
  );

  const placesByCategory = useMemo<BarDatum[]>(() => {
    const counts = new Map<string, number>();
    places.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    return [...counts].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
  }, []);

  const drawnTotals = useMemo(
    () =>
      drawn.reduce(
        (acc, f) => {
          const m = featureMetrics(f);
          return { area: acc.area + m.area, length: acc.length + (m.area ? 0 : m.length) };
        },
        { area: 0, length: 0 }
      ),
    [drawn]
  );

  const totalPopulation = cities.reduce((s, c) => s + c.population, 0);

  return (
    <div className="space-y-7">
      <Section title="Dataset overview">
        <div className="grid grid-cols-2 gap-2.5">
          <StatTile label="Upazilas" value={upazilas?.features.length ?? 0} icon={<MapIcon size={16} />} tone={OVERLAY_COLORS.upazilas} />
          <StatTile label="River network" value={riverKm} format={(v) => `${formatCompact(v)} km`} icon={<Waves size={16} />} tone={OVERLAY_COLORS.rivers} />
          <StatTile label="Major cities" value={cities.length} icon={<Building2 size={16} />} tone={OVERLAY_COLORS.cities} />
          <StatTile
            label="Urban population"
            value={totalPopulation}
            format={formatCompact}
            icon={<Users size={16} />}
            tone={BRAND}
            hint="Sum of metro areas"
          />
          <StatTile label="Places of interest" value={places.length} icon={<Flag size={16} />} tone={OVERLAY_COLORS.places} />
          <StatTile label="Divisions" value={divisions.length} icon={<Landmark size={16} />} tone={OVERLAY_COLORS.divisions} />
        </div>
      </Section>

      <Section title="In the current view">
        <Card className="flex items-center gap-3 p-3">
          <span className="grid size-9 place-items-center rounded-xl bg-accent/15 text-accent">
            <Eye size={17} />
          </span>
          <div className="grid flex-1 grid-cols-3 text-center">
            <ViewStat label="Places" value={inView.places} />
            <ViewStat label="Cities" value={inView.cities} />
            <ViewStat label="People" value={inView.population} compact />
          </div>
        </Card>
        <p className="text-[11px] text-muted">Pan or zoom the map — these numbers update live.</p>
      </Section>

      <Section title="City population (metro)">
        <HBarChart
          data={cityPopulation}
          valueLabel="Population"
          format={formatCompact}
          onSelect={(d) => {
            const city = cities.find((c) => c.id === d.id);
            if (city) flyTo(city.position, 11);
          }}
        />
        <p className="text-[11px] text-muted">Click a bar to fly to the city.</p>
      </Section>

      <Section title="Upazilas per division">
        {upazilasByDivision.length ? (
          <HBarChart data={upazilasByDivision} valueLabel="Upazilas" format={formatNumber} />
        ) : (
          <div className="h-40 animate-pulse rounded-xl bg-surface-2" />
        )}
        <p className="text-[11px] text-muted">Boundary data predates the Rangpur (2010) and Mymensingh (2015) divisions.</p>
      </Section>

      <Section title="Places by category">
        <HBarChart data={placesByCategory} valueLabel="Places" format={formatNumber} />
      </Section>

      <Section title="My layers">
        <div className="grid grid-cols-3 gap-2">
          <Card className="p-3">
            <div className="font-mono text-sm font-semibold">{drawn.length}</div>
            <div className="text-[10px] text-muted">shapes</div>
          </Card>
          <Card className="p-3">
            <div className="font-mono text-sm font-semibold">{formatArea(drawnTotals.area)}</div>
            <div className="text-[10px] text-muted">total area</div>
          </Card>
          <Card className="p-3">
            <div className="font-mono text-sm font-semibold">{formatDistance(drawnTotals.length)}</div>
            <div className="text-[10px] text-muted">line length</div>
          </Card>
        </div>
      </Section>
    </div>
  );
}

function ViewStat({ label, value, compact }: { label: string; value: number; compact?: boolean }) {
  return (
    <div>
      <div className="font-mono text-base font-semibold tabular-nums">{compact ? formatCompact(value) : value}</div>
      <div className="text-[10px] text-muted">{label}</div>
    </div>
  );
}
