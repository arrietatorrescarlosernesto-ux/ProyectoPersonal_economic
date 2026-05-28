export default function FraudePage() {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div className="rounded-2xl border border-border/10 bg-panel/60 p-4 shadow-glow">
        <div className="text-sm font-semibold text-text">Stream de transacciones</div>
        <div className="mt-1 text-xs text-textMuted">
          Próximo paso: generador en vivo + controles (pausa/velocidad) + tabla con scroll.
        </div>
        <div className="mt-4 h-[520px] rounded-xl border border-border/10 bg-panel2/30" />
      </div>

      <div className="rounded-2xl border border-border/10 bg-panel/60 p-4 shadow-glow">
        <div className="text-sm font-semibold text-text">Detección de anomalías</div>
        <div className="mt-1 text-xs text-textMuted">
          Próximo paso: scoring simple (z-score robusto) + alertas destacadas.
        </div>
        <div className="mt-4 h-[520px] rounded-xl border border-border/10 bg-panel2/30" />
      </div>
    </div>
  );
}

