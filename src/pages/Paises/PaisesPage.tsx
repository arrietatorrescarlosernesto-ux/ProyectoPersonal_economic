import Plot from "react-plotly.js";

const countries = [
  { id: "china", label: "China", kpi: [78, 64, 59, 82] },
  { id: "brasil", label: "Brasil", kpi: [52, 58, 63, 61] },
  { id: "europa", label: "Europa", kpi: [61, 55, 72, 69] },
  { id: "mexico", label: "México", kpi: [49, 57, 55, 58] },
];

export default function PaisesPage() {
  const c = countries;

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div className="rounded-2xl border border-border/10 bg-panel/60 p-4 shadow-glow">
        <div className="text-sm font-semibold text-text">Comparativa (Radar)</div>
        <div className="mt-1 text-xs text-textMuted">Volatilidad / Riesgo / Inclusión / Adopción (simulado)</div>

        <div className="mt-4 h-[520px]">
          <Plot
            data={c.map((x) => ({
              type: "scatterpolar",
              r: x.kpi,
              theta: ["Volatilidad", "Riesgo", "Inclusión", "Adopción"],
              fill: "toself",
              name: x.label,
              opacity: 0.5,
            }))}
            layout={{
              autosize: true,
              margin: { l: 24, r: 24, t: 10, b: 10 },
              paper_bgcolor: "rgba(0,0,0,0)",
              font: { color: "rgba(235,244,255,0.92)" },
              polar: {
                bgcolor: "rgba(0,0,0,0)",
                radialaxis: { gridcolor: "rgba(255,255,255,0.06)", tickfont: { color: "rgba(168,186,206,0.9)" } },
                angularaxis: { gridcolor: "rgba(255,255,255,0.06)", tickfont: { color: "rgba(168,186,206,0.9)" } },
              },
              showlegend: true,
              legend: { bgcolor: "rgba(0,0,0,0)", font: { size: 11, color: "rgba(168,186,206,0.95)" } },
            }}
            config={{ displayModeBar: false, responsive: true }}
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border/10 bg-panel/60 p-4 shadow-glow">
        <div className="text-sm font-semibold text-text">Notas rápidas</div>
        <div className="mt-2 space-y-2 text-sm text-textMuted">
          <div>China: alta adopción digital con volatilidad moderada.</div>
          <div>Europa: fuerte inclusión, riesgo sistémico relativamente contenido.</div>
          <div>Brasil/México: espacio para mejorar adopción e inclusión sin elevar riesgo.</div>
        </div>
      </div>
    </div>
  );
}

