import { urgMap, gravMap } from "../constants";
import { exportPDF } from "../utils/exportPDF";
import { stepIcons, IconArrowLeft, IconPerson, IconDownload, IconCheck } from "./Icons";
import TFPanel from "./TFPanel";

export default function ResultView({ entry, onBack, theme }) {
  const { dark: d, bg2, border, t1, t2, t3 } = theme;
  const res  = entry.resultado;
  const tf   = entry.tfData;
  const urg  = urgMap[res.urgencia]  || urgMap.rotina;
  const grav = gravMap[res.gravidade] || gravMap.leve;

  const card = { background: bg2, border: `0.5px solid ${border}`, borderRadius: 16, padding: "18px 20px", marginBottom: 12 };
  const sRow = { display: "flex", gap: 10, padding: "11px 14px", borderRadius: 10, border: `0.5px solid ${border}`, background: d ? "#22222f" : "#f0f0f8", marginBottom: 8, alignItems: "flex-start" };
  const btnG = { width: "100%", padding: 12, fontSize: 14, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: `0.5px solid ${border}`, background: "transparent", color: t1 };
  const btnP = { width: "100%", padding: 13, fontSize: 15, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: "none", background: "#4f46e5", color: "white" };

  return (
    <div>
      {onBack && (
        <button onClick={onBack} style={{ ...btnG, width: "auto", padding: "8px 14px", fontSize: 13, marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
          <IconArrowLeft color={t1} /> Voltar
        </button>
      )}

      <div style={{ fontSize: 12, color: t3, marginBottom: 12 }}>
        {new Date(entry.date).toLocaleString("pt-BR")}
      </div>

      {/* Specialist card */}
      <div style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", borderRadius: 16, padding: "18px 20px", marginBottom: 12 }}>
        <p style={{ margin: "0 0 10px", fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: "1px" }}>
          Especialista recomendado
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconPerson />
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 600, fontSize: 19, color: "white" }}>{res.medico}</p>
              <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: "rgba(255,255,255,.2)", color: "white" }}>IDEAL</span>
            </div>
          </div>
          <button
            onClick={() => exportPDF(entry)}
            style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,.15)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            title="Exportar PDF"
          >
            <IconDownload />
          </button>
        </div>
      </div>

      {/* TensorFlow panel */}
      {tf && <TFPanel tf={tf} theme={theme} />}

      {/* Condition card */}
      <div style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
          <div style={{ flex: 1 }}>
            <p style={{ margin: "0 0 2px", fontSize: 11, fontWeight: 600, color: t3, textTransform: "uppercase", letterSpacing: ".5px" }}>Condição identificada</p>
            <p style={{ margin: 0, fontWeight: 500, fontSize: 20, color: t1 }}>{res.condicao}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end", flexShrink: 0, marginLeft: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: d ? grav.bgD : grav.bg, color: grav.color }}>{grav.label}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: d ? urg.bgD : urg.bg, color: urg.color, border: `0.5px solid ${urg.border}` }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {urg.label}
            </span>
          </div>
        </div>
        <p style={{ margin: "0 0 8px", fontSize: 14, color: t2, lineHeight: 1.7 }}>{res.descricao}</p>
        {res.analise_visual && (
          <div style={{ background: d ? "#1e1040" : "#f5f3ff", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: d ? "#a78bfa" : "#6d28d9", borderLeft: "3px solid #7c3aed" }}>
            <strong>Análise visual:</strong> {res.analise_visual}
          </div>
        )}
      </div>

      {/* Next steps */}
      <div style={card}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: d ? "#0d2e1a" : "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IconCheck />
          </div>
          <p style={{ margin: 0, fontWeight: 500, fontSize: 15, color: t1 }}>Próximos passos</p>
        </div>

        {/* Warning row */}
        <div style={{ ...sRow, borderColor: d ? "#5a3a00" : "#fde68a", background: d ? "#2d1f00" : "#fffbeb" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.2" style={{ flexShrink: 0, marginTop: 1 }}>
            <path d="m10.29 3.86-8.29 14A2 2 0 0 0 3.72 21h16.56a2 2 0 0 0 1.72-3.14l-8.29-14a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          <p style={{ margin: 0, fontSize: 13, color: d ? "#f59e0b" : "#92400e", lineHeight: 1.55 }}>
            <strong>AVISO:</strong> Identificação preliminar. NÃO substitui consulta médica.
          </p>
        </div>

        {res.cuidados?.map((c, i) => (
          <div key={i} style={sRow}>
            {stepIcons[i % stepIcons.length]}
            <p style={{ margin: 0, fontSize: 13, color: t2, lineHeight: 1.55 }}>{c}</p>
          </div>
        ))}
      </div>

      <button onClick={() => exportPDF(entry)} style={{ ...btnP, marginBottom: 10, background: "#059669" }}>
        📄 Exportar Relatório PDF
      </button>
    </div>
  );
}
