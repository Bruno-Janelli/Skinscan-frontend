import { useState } from "react";
import { urgMap, gravMap } from "../constants";
import { IconArrowLeft, IconTrash } from "./Icons";
import ResultView from "./ResultView";

export default function HistoryView({ history, onBack, onDelete, onClear, theme }) {
  const [selected, setSelected] = useState(null);
  const { dark: d, bg1, bg2, border, t1, t2, t3 } = theme;

  const card = { background: bg2, border: `0.5px solid ${border}`, borderRadius: 16, padding: "18px 20px", marginBottom: 12 };
  const btnG = { width: "100%", padding: 12, fontSize: 14, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: `0.5px solid ${border}`, background: "transparent", color: t1 };
  const btnP = { width: "100%", padding: 13, fontSize: 15, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: "none", background: "#4f46e5", color: "white" };

  if (selected) {
    return (
      <ResultView
        entry={selected}
        onBack={() => setSelected(null)}
        theme={theme}
      />
    );
  }

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <button onClick={onBack} style={{ ...btnG, width: "auto", padding: "8px 14px", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
          <IconArrowLeft color={t1} /> App
        </button>
        <p style={{ margin: 0, fontWeight: 600, fontSize: 17, color: t1 }}>Histórico</p>
        <span style={{ marginLeft: "auto", fontSize: 12, color: t3 }}>
          {history.length} análise{history.length !== 1 ? "s" : ""}
        </span>
      </div>

      {history.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔬</div>
          <p style={{ fontWeight: 500, color: t1, marginBottom: 6 }}>Nenhuma análise ainda</p>
          <p style={{ fontSize: 13, color: t2, marginBottom: 20 }}>Suas análises aparecerão aqui após a primeira consulta.</p>
          <button style={{ ...btnP, maxWidth: 200, margin: "0 auto" }} onClick={onBack}>Fazer análise</button>
        </div>
      ) : (
        <>
          {history.map((entry) => {
            const res  = entry.resultado;
            const grav = gravMap[res.gravidade] || gravMap.leve;
            const urg  = urgMap[res.urgencia]  || urgMap.rotina;
            return (
              <div
                key={entry.id}
                style={{ ...card, cursor: "pointer", position: "relative" }}
                onClick={() => setSelected(entry)}
              >
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  {entry.imageThumb && (
                    <img src={entry.imageThumb} alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                      <p style={{ margin: 0, fontWeight: 600, fontSize: 15, color: t1 }}>{res.condicao}</p>
                      <button
                        onClick={(e) => { e.stopPropagation(); onDelete(entry.id); }}
                        style={{ background: "none", border: "none", cursor: "pointer", color: t3, padding: "0 0 0 8px", flexShrink: 0 }}
                      >
                        <IconTrash color={t3} />
                      </button>
                    </div>
                    <p style={{ margin: "0 0 8px", fontSize: 12, color: t3 }}>{new Date(entry.date).toLocaleString("pt-BR")}</p>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: d ? grav.bgD : grav.bg, color: grav.color }}>{grav.label}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: d ? urg.bgD : urg.bg, color: urg.color }}>{urg.label}</span>
                      <span style={{ fontSize: 11, color: t3 }}>→ {res.medico}</span>
                      {entry.tfData && (
                        <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 20, background: d ? "#2a1500" : "#fff7ed", color: "#f97316", fontWeight: 600 }}>
                          ⚡ TF {entry.tfData.inflammationScore}/100
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <button
            onClick={() => { if (window.confirm("Apagar todo o histórico?")) onClear(); }}
            style={{ ...btnG, marginTop: 4, color: "#dc2626", borderColor: "#fecaca" }}
          >
            🗑 Limpar histórico
          </button>
        </>
      )}
    </>
  );
}
