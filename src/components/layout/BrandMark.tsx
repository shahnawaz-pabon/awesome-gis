import { OVERLAY_COLORS, TOOL_COLORS } from "@/config/palette";

const SLABS = [
  { y: 21, color: TOOL_COLORS.measure },
  { y: 15.5, color: OVERLAY_COLORS.divisionAreas },
  { y: 10, color: OVERLAY_COLORS.rivers },
];

/** Logo: three isometric map layers in a gradient-bordered tile. */
export const BrandMark = () => (
  <span className="logo-tile grid size-[42px] shrink-0 place-items-center rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-4">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden>
      {SLABS.map((s) => (
        <path key={s.y} d={`M16 ${s.y - 6.5} 28 ${s.y} 16 ${s.y + 6.5} 4 ${s.y}Z`} fill={s.color} stroke="var(--surface-solid)" strokeWidth="1.2" />
      ))}
    </svg>
  </span>
);
