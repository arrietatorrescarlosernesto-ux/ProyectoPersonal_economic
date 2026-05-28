export type KpiKey = "volatilidad" | "riesgo" | "inclusion" | "adopcion";

export type KpiPoint = {
  t: string;
  volatilidad: number;
  riesgo: number;
  inclusion: number;
  adopcion: number;
};

export const kpiSeries: KpiPoint[] = [
  { t: "2025-01", volatilidad: 42, riesgo: 55, inclusion: 61, adopcion: 58 },
  { t: "2025-02", volatilidad: 46, riesgo: 57, inclusion: 63, adopcion: 60 },
  { t: "2025-03", volatilidad: 49, riesgo: 59, inclusion: 64, adopcion: 62 },
  { t: "2025-04", volatilidad: 45, riesgo: 58, inclusion: 66, adopcion: 65 },
  { t: "2025-05", volatilidad: 48, riesgo: 61, inclusion: 67, adopcion: 69 },
  { t: "2025-06", volatilidad: 52, riesgo: 64, inclusion: 69, adopcion: 72 },
  { t: "2025-07", volatilidad: 50, riesgo: 63, inclusion: 70, adopcion: 74 },
  { t: "2025-08", volatilidad: 47, riesgo: 60, inclusion: 71, adopcion: 76 },
  { t: "2025-09", volatilidad: 44, riesgo: 58, inclusion: 72, adopcion: 79 },
  { t: "2025-10", volatilidad: 46, riesgo: 59, inclusion: 73, adopcion: 81 },
  { t: "2025-11", volatilidad: 49, riesgo: 62, inclusion: 74, adopcion: 83 },
  { t: "2025-12", volatilidad: 51, riesgo: 65, inclusion: 75, adopcion: 85 },
];

export const kpiMeta: Record<
  KpiKey,
  { label: string; unit: string; accent: "accent" | "accent2" | "warn" | "danger" }
> = {
  volatilidad: { label: "Volatilidad", unit: "pts", accent: "warn" },
  riesgo: { label: "Riesgo sistémico", unit: "pts", accent: "danger" },
  inclusion: { label: "Inclusión financiera", unit: "pts", accent: "accent2" },
  adopcion: { label: "Adopción IA/Cloud", unit: "pts", accent: "accent" },
};

