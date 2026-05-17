export default function StepSintomas({ theme, sintomas, onChange, onBack, onAnalyze, hasImage }) {
  const { bg2, bg3, border, t1, t2, t3 } = theme;

  const btnP = { width: "100%", padding: 13, fontSize: 15, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: "none", background: "#4f46e5", color: "white" };
  const btnG = { width: "100%", padding: 12, fontSize: 14, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: `0.5px solid ${border}`, background: "transparent", color: t1 };

  const canAnalyze = !!sintomas || !!hasImage;

  const shortcuts = [
    "Coceira intensa", "Descamação", "Vermelhidão",
    "Bolhas", "Dor ou ardência", "Há menos de 1 semana",
  ];

  return (
    <div>
      <p style={{ fontWeight: 500, fontSize: 16, color: t1, margin: "0 0 4px" }}>Sintomas</p>
      <p style={{ fontSize: 13, color: t2, marginBottom: 14 }}>Complementa a análise de imagem.</p>

      <textarea
        value={sintomas}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex: Mancha vermelha com coceira intensa há 3 dias..."
        rows={4}
        style={{ width: "100%", padding: "12px 14px", fontSize: 14, borderRadius: 12, border: `0.5px solid ${border}`, background: bg2, color: t1, resize: "vertical", lineHeight: 1.6, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
      />

      <p style={{ fontSize: 12, color: t3, margin: "8px 0 10px" }}>Atalhos rápidos:</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 18 }}>
        {shortcuts.map((s) => (
          <button
            key={s}
            onClick={() => onChange((prev) => prev ? prev + ", " + s.toLowerCase() : s.toLowerCase())}
            style={{ padding: "6px 12px", fontSize: 12, cursor: "pointer", borderRadius: 8, border: `0.5px solid ${border}`, background: bg3, color: t2, textAlign: "left" }}
          >
            + {s}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button style={{ ...btnG, flex: 1 }} onClick={onBack}>Voltar</button>
        <button
          style={{ ...btnP, flex: 2, ...(!canAnalyze ? { background: bg3, color: t3, cursor: "not-allowed" } : {}) }}
          disabled={!canAnalyze}
          onClick={onAnalyze}
        >
          Analisar agora →
        </button>
      </div>
    </div>
  );
}
