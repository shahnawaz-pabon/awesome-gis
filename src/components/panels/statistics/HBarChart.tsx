import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useChartTheme } from "./chartTheme";

export interface BarDatum {
  label: string;
  value: number;
  /** Optional payload handed back on click. */
  id?: string;
}

interface HBarChartProps {
  data: BarDatum[];
  valueLabel: string;
  format: (value: number) => string;
  onSelect?: (datum: BarDatum) => void;
}

const ROW_HEIGHT = 26;

/** Single-series horizontal bar chart with hover tooltip; bars are clickable. */
export function HBarChart({ data, valueLabel, format, onSelect }: HBarChartProps) {
  const theme = useChartTheme();
  return (
    <div style={{ height: data.length * ROW_HEIGHT + 28 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 12, bottom: 0, left: 0 }} barCategoryGap={4}>
          <CartesianGrid horizontal={false} stroke={theme.grid} />
          <XAxis
            type="number"
            tickFormatter={format}
            tick={{ fill: theme.text, fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={92}
            tick={{ fill: theme.text, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: theme.cursor }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as BarDatum;
              return (
                <div className="glass rounded-lg px-2.5 py-1.5 text-xs">
                  <div className="font-medium">{d.label}</div>
                  <div className="text-muted">
                    {valueLabel}: <span className="font-mono text-fg">{format(d.value)}</span>
                  </div>
                </div>
              );
            }}
          />
          <Bar
            dataKey="value"
            fill={theme.series}
            radius={[0, 4, 4, 0]}
            maxBarSize={16}
            isAnimationActive
            animationDuration={800}
            className={onSelect ? "cursor-pointer" : undefined}
            onClick={(entry) => onSelect?.(entry.payload as BarDatum)}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
