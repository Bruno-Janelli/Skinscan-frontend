import { useState } from "react";
import { flagLabels } from "../constants";

export default function TFPanel({ tf, theme }) {
  const [open, setOpen] = useState(false);
  const { dark: d, bg2, bg3, border, t1, t2, t3 } = theme;

  const card = { background: bg2, border: `0.5px solid ${border}`, borderRadius: 16, padding: "18px 20px", marginBottom: 12 };

  return (
    <div style={card}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{ width: "100%", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 0 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: d ? "#2a1500" : "#fff7ed", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 14 }}>⚡</span>
          </div>
          <p style={{ margin: 0, fontWeight: 500, fontSize: 14, color: t1 }}>Dados TensorFlow.js</p>
          <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 20, background: d ? "#1e3a1e" : "#dcfce7", color: "#16a34a", fontWeight: 600 }}>RAW</span>
        </div>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t3} strokeWidth="2"
          style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div style={{ marginTop: 14 }}>
          {/* Inflammation bar */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: t2, fontWeight: 500 }}>Score de Inflamação</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: tf.inflammationScore > 60 ? "#dc2626" : tf.inflammationScore > 35 ? "#d97706" : "#16a34a" }}>
                {tf.inflammationScore}/100
              </span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: bg3, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${tf.inflammationScore}%`, background: tf.inflammationScore > 60 ? "#dc2626" : tf.inflammationScore > 35 ? "#f59e0b" : "#16a34a", borderRadius: 4 }} />
            </div>
          </div>

          {/* RGB channels */}
          <p style={{ fontSize: 11, fontWeight: 600, color: t3, textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 8 }}>Canais RGB</p>
          {[["R", tf.channels.r, "#ef4444"], ["G", tf.channels.g, "#22c55e"], ["B", tf.channels.b, "#3b82f6"]].map(([ch, val, col]) => (
            <div key={ch} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: col, width: 12 }}>{ch}</span>
              <div style={{ flex: 1, height: 6, borderRadius: 4, background: bg3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(val / 255) * 100}%`, background: col, borderRadius: 4 }} />
              </div>
              <span style={{ fontSize: 11, color: t3, width: 28, textAlign: "right" }}>{val}</span>
            </div>
          ))}

          {/* Flags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
            {Object.entries(tf.interpretation).map(([k, v]) => (
              <span key={k} style={{ fontSize: 11, padding: "3px 9px", borderRadius: 20, fontWeight: 600, background: v ? (d ? "#2d0a0a" : "#fef2f2") : (d ? "#0d2e1a" : "#f0fdf4"), color: v ? "#dc2626" : "#16a34a" }}>
                {v ? "⚠" : "✓"} {flagLabels[k] || k}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
