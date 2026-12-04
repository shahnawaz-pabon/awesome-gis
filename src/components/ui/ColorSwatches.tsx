import { SHAPE_COLORS } from "@/config/map";
import { cn } from "@/lib/cn";

export function ColorSwatches({ value, onChange }: { value: string; onChange: (color: string) => void }) {
  return (
    <div className="flex gap-1.5">
      {SHAPE_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={`Colour ${color}`}
          onClick={() => onChange(color)}
          className={cn(
            "size-5 rounded-full ring-offset-2 ring-offset-surface-solid transition-transform hover:scale-110",
            value === color && "ring-2 ring-fg/60"
          )}
          style={{ background: color }}
        />
      ))}
    </div>
  );
}
