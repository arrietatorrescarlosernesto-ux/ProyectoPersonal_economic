import { ResponsiveContainer, LineChart, Line, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

type KpiCardProps = {
  label: string;
  unit: string;
  value: number;
  deltaPct: number;
  accent: "accent" | "accent2" | "warn" | "danger";
  data: Array<Record<string, unknown>>;
  dataKey: string;
};

export default function KpiCard({
  label,
  unit,
  value,
  deltaPct,
  accent,
  data,
  dataKey,
}: KpiCardProps) {
  const up = deltaPct >= 0;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/10 bg-panel/60 p-4 shadow-glow">
      <div className={cn("pointer-events-none absolute inset-0 opacity-80", "bg-gradient-to-br")}>
        <div
          className={cn(
            "absolute -left-24 -top-24 h-56 w-56 rounded-full blur-3xl",
            accent === "accent" && "bg-accent/20",
            accent === "accent2" && "bg-accent2/18",
            accent === "warn" && "bg-warn/18",
            accent === "danger" && "bg-danger/16"
          )}
        />
      </div>

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="truncate text-xs text-textMuted">{label}</div>
          <div className="mt-2 flex items-baseline gap-2">
            <div className="text-2xl font-semibold tabular-nums text-text">{value.toFixed(0)}</div>
            <div className="text-xs text-textMuted">{unit}</div>
          </div>
        </div>

        <div
          className={cn(
            "rounded-full border px-2 py-1 text-[11px] tabular-nums",
            up ? "border-accent2/25 bg-accent2/10 text-accent2" : "border-danger/25 bg-danger/10 text-danger"
          )}
        >
          {up ? "+" : ""}
          {deltaPct.toFixed(1)}%
        </div>
      </div>

      <div className="relative mt-4 h-14">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Tooltip
              cursor={false}
              contentStyle={{
                background: "rgba(12, 18, 28, 0.92)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                color: "rgba(235,244,255,0.92)",
              }}
              labelStyle={{ color: "rgba(168,186,206,0.9)" }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={
                accent === "accent"
                  ? "rgb(var(--accent))"
                  : accent === "accent2"
                    ? "rgb(var(--accent2))"
                    : accent === "warn"
                      ? "rgb(var(--warn))"
                      : "rgb(var(--danger))"
              }
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

