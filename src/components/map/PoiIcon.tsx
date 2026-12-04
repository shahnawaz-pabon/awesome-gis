import { Building2, Flag, Landmark, MapPin, type LucideIcon } from "lucide-react";
import type { PoiKind } from "@/types/geo";

const kindIcon: Record<PoiKind, LucideIcon> = {
  place: Flag,
  city: Building2,
  division: Landmark,
  upazila: MapPin,
};

/** Glyph used for a point-of-interest kind, in markers and lists alike. */
export function PoiIcon({ kind, size = 14 }: { kind: PoiKind; size?: number }) {
  const Icon = kindIcon[kind];
  return <Icon size={size} strokeWidth={2.4} />;
}
