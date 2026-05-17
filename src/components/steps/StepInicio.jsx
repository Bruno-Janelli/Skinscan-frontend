export default function StepInicio({ theme, onNext }) {
  const { dark: d, bg2, border, t1, t2 } = theme;
  const btnP = { width: "100%", padding: 13, fontSize: 15, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: "none", background: "#4f46e5", color: "white" };

  const features = [
    { icon: "⚡", title: "TensorFlow.js analisa pixels",     desc: "Vermelhidão, textura, manchas, score de inflamação", ab: d ? "#2a1500" : "#fff7ed" },
    { icon: "👁️", title: "Claude interpreta visualmente",    desc: "Análise visual direta + dados quantitativos",        ab: d ? "#1e1040" : "#ede9fe" },
    { icon: "🩺", title: "Diagnóstico + histórico",          desc: "Salvo localmente com export PDF",                    ab: d ? "#0d2e1a" : "#dcfce7" },
  ];

  return (
    <div>
      <p style={{ color: t2, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
        Versão avançada com <strong style={{ color: t1 }}>análise de pixels via TensorFlow.js</strong> combinada com <strong style={{ color: t1 }}>Claude Vision</strong>.
      </p>
      <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
        {features.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, border: `0.5px solid ${border}`, background: bg2 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: item.ab, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 20 }}>
              {item.icon}
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 500, fontSize: 14, color: t1 }}>{item.title}</p>
              <p style={{ margin: 0, fontSize: 12, color: t2 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <button style={btnP} onClick={onNext}>Começar análise →</button>
    </div>
  );
}
