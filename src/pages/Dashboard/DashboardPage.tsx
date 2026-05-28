import Plot from "react-plotly.js";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import KpiCard from "@/components/ui/KpiCard";
import { kpiMeta, kpiSeries, type KpiKey } from "@/data/dashboardMock";

export default function DashboardPage() {
  const last = kpiSeries[kpiSeries.length - 1];
  const prev = kpiSeries[kpiSeries.length - 2];

  const kpis: KpiKey[] = ["volatilidad", "riesgo", "inclusion", "adopcion"];

  const scatterX = kpiSeries.map((p) => p.adopcion);
  const scatterY = kpiSeries.map((p) => p.volatilidad);
  const scatterText = kpiSeries.map((p) => p.t);

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {kpis.map((key) => {
          const meta = kpiMeta[key];
          const value = last[key];
          const deltaPct = ((value - prev[key]) / prev[key]) * 100;

          return (
            <KpiCard
              key={key}
              label={meta.label}
              unit={meta.unit}
              value={value}
              deltaPct={deltaPct}
              accent={meta.accent}
              data={kpiSeries}
              dataKey={key}
            />
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-border/10 bg-panel/60 p-4 shadow-glow">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-text">Evolución temporal</div>
              <div className="text-xs text-textMuted">KPIs globales (datos simulados)</div>
            </div>
            <div className="text-[11px] text-textMuted">Rango: 12M</div>
          </div>

          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={kpiSeries} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(var(--accent2))" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="rgb(var(--accent2))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="t" tick={{ fill: "rgba(168,186,206,0.85)", fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "rgba(168,186,206,0.85)", fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(12, 18, 28, 0.92)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12,
                    color: "rgba(235,244,255,0.92)",
                  }}
                  labelStyle={{ color: "rgba(168,186,206,0.9)" }}
                />
                <Area
                  type="monotone"
                  dataKey="adopcion"
                  stroke="rgb(var(--accent))"
                  strokeWidth={2}
                  fill="url(#g1)"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="inclusion"
                  stroke="rgb(var(--accent2))"
                  strokeWidth={2}
                  fill="url(#g2)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border/10 bg-panel/60 p-4 shadow-glow">
          <div>
            <div className="text-sm font-semibold text-text">Relación digitalización ↔ volatilidad</div>
            <div className="text-xs text-textMuted">Scatter Plot (Plotly)</div>
          </div>

          <div className="mt-4 h-64">
            <Plot
              data={[
                {
                  type: "scatter",
                  mode: "markers+lines",
                  x: scatterX,
                  y: scatterY,
                  text: scatterText,
                  marker: { size: 9, color: "rgba(0,229,255,0.9)", line: { width: 1, color: "rgba(255,255,255,0.15)" } },
                  line: { width: 2, color: "rgba(0,229,255,0.25)" },
                  hovertemplate: "<b>%{text}</b><br>Adopción: %{x}<br>Volatilidad: %{y}<extra></extra>",
                },
              ]}
              layout={{
                autosize: true,
                margin: { l: 40, r: 16, t: 10, b: 36 },
                paper_bgcolor: "rgba(0,0,0,0)",
                plot_bgcolor: "rgba(0,0,0,0)",
                xaxis: { title: "Adopción IA/Cloud", gridcolor: "rgba(255,255,255,0.06)", zeroline: false, tickfont: { color: "rgba(168,186,206,0.9)" }, titlefont: { color: "rgba(168,186,206,0.9)" } },
                yaxis: { title: "Volatilidad", gridcolor: "rgba(255,255,255,0.06)", zeroline: false, tickfont: { color: "rgba(168,186,206,0.9)" }, titlefont: { color: "rgba(168,186,206,0.9)" } },
                font: { color: "rgba(235,244,255,0.92)" },
              }}
              config={{ displayModeBar: false, responsive: true }}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

