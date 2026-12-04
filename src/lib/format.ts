const numberFmt = new Intl.NumberFormat("en-US");
const compactFmt = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export const formatNumber = (n: number) => numberFmt.format(Math.round(n));
export const formatCompact = (n: number) => compactFmt.format(n);

/** Human-friendly distance: metres below 1 km, kilometres above. */
export function formatDistance(km: number): string {
  if (!Number.isFinite(km)) return "—";
  if (km < 1) return `${Math.round(km * 1000)} m`;
  if (km < 100) return `${km.toFixed(2)} km`;
  return `${formatNumber(km)} km`;
}

/** Human-friendly area from square metres: m², ha or km². */
export function formatArea(m2: number): string {
  if (!Number.isFinite(m2)) return "—";
  if (m2 < 10_000) return `${Math.round(m2)} m²`;
  if (m2 < 1_000_000) return `${(m2 / 10_000).toFixed(2)} ha`;
  const km2 = m2 / 1_000_000;
  return km2 < 100 ? `${km2.toFixed(2)} km²` : `${formatNumber(km2)} km²`;
}

export const formatCoord = (value: number, axis: "lat" | "lng") => {
  const hemi = axis === "lat" ? (value >= 0 ? "N" : "S") : value >= 0 ? "E" : "W";
  return `${Math.abs(value).toFixed(5)}° ${hemi}`;
};

/** Compact travel time from minutes: "45 min", "2h 05m", "1d 3h". */
export function formatDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes < 0) return "—";
  const total = Math.round(minutes);
  if (total < 60) return `${Math.max(total, 1)} min`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h < 24) return `${h}h ${String(m).padStart(2, "0")}m`;
  return `${Math.floor(h / 24)}d ${h % 24}h`;
}
