import { urgMap, gravMap, flagLabels } from "../constants";

export function exportPDF(entry) {
  const w = window.open("", "_blank");
  const urg  = urgMap[entry.resultado.urgencia]  || urgMap.rotina;
  const grav = gravMap[entry.resultado.gravidade] || gravMap.leve;
  const tf   = entry.tfData;

  w.document.write(`<!DOCTYPE html>
<html><head>
  <meta charset="utf-8">
  <title>SkinScan – Relatório</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:system-ui,sans-serif;padding:40px;color:#111;background:#fff;max-width:720px;margin:0 auto}
    .header{display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;padding-bottom:16px;border-bottom:2px solid #4f46e5}
    .logo{display:flex;align-items:center;gap:10px}
    .logo-box{width:44px;height:44px;background:linear-gradient(135deg,#4f46e5,#7c3aed);border-radius:12px;display:flex;align-items:center;justify-content:center}
    h1{font-size:22px;font-weight:700;color:#4f46e5}
    .subtitle{font-size:12px;color:#888}
    .date{font-size:12px;color:#888;text-align:right}
    .section{margin-bottom:24px;padding:20px;border:1px solid #e5e5ef;border-radius:12px}
    .section-title{font-size:11px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:.6px;margin-bottom:12px}
    .condition{font-size:24px;font-weight:700;color:#111;margin-bottom:8px}
    .desc{font-size:14px;color:#555;line-height:1.7;margin-bottom:12px}
    .badges{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
    .badge{padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600}
    .visual{font-size:13px;color:#6d28d9;background:#f5f3ff;padding:10px 14px;border-radius:8px;border-left:3px solid #7c3aed;margin-top:8px}
    .specialist{background:linear-gradient(135deg,#4f46e5,#7c3aed);border-radius:12px;padding:20px;color:white;margin-bottom:24px}
    .spec-label{font-size:10px;font-weight:700;opacity:.6;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px}
    .spec-name{font-size:22px;font-weight:700}
    .step{display:flex;gap:10px;padding:10px 14px;border-radius:8px;border:1px solid #e5e5ef;background:#f8f8fc;margin-bottom:8px;align-items:flex-start}
    .step-dot{width:8px;height:8px;border-radius:50%;background:#4f46e5;margin-top:5px;flex-shrink:0}
    .step-text{font-size:13px;color:#555;line-height:1.5}
    .tf-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
    .tf-box{background:#f8f8fc;border-radius:8px;padding:10px 12px}
    .tf-label{font-size:11px;color:#888;margin-bottom:4px}
    .tf-value{font-size:15px;font-weight:700;color:#111}
    .bar-wrap{height:6px;background:#e5e5ef;border-radius:4px;overflow:hidden;margin-top:4px}
    .bar-fill{height:100%;border-radius:4px}
    .flags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
    .flag{padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600}
    .warning{background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:12px 16px;font-size:13px;color:#92400e;margin-top:8px}
    .footer{text-align:center;font-size:11px;color:#aaa;margin-top:32px;padding-top:16px;border-top:1px solid #e5e5ef}
    @media print{body{padding:20px}.no-print{display:none}}
  </style>
</head><body>
  <div class="header">
    <div class="logo">
      <div class="logo-box">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/>
          <path d="M8 12a4 4 0 0 0 8 0"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      </div>
      <div><h1>SkinScan PRO</h1><div class="subtitle">TensorFlow.js + Claude Vision</div></div>
    </div>
    <div class="date"><strong>Relatório de Análise</strong><br>${new Date(entry.date).toLocaleString("pt-BR")}</div>
  </div>

  <div class="specialist">
    <div class="spec-label">Especialista recomendado</div>
    <div class="spec-name">${entry.resultado.medico}</div>
    <div style="font-size:12px;opacity:.7;margin-top:4px">Consulta ${urg.label.toLowerCase()} recomendada</div>
  </div>

  <div class="section">
    <div class="section-title">Condição identificada</div>
    <div class="condition">${entry.resultado.condicao}</div>
    <div class="badges">
      <span class="badge" style="background:${grav.bg};color:${grav.color}">${grav.label}</span>
      <span class="badge" style="background:${urg.bg};color:${urg.color};border:1px solid ${urg.border}">⏱ ${urg.label}</span>
    </div>
    <div class="desc">${entry.resultado.descricao}</div>
    ${entry.resultado.analise_visual ? `<div class="visual"><strong>Análise visual:</strong> ${entry.resultado.analise_visual}</div>` : ""}
    ${entry.sintomas ? `<div style="margin-top:12px;font-size:13px;color:#555"><strong>Sintomas relatados:</strong> ${entry.sintomas}</div>` : ""}
  </div>

  <div class="section">
    <div class="section-title">Próximos passos recomendados</div>
    <div class="warning">⚠️ <strong>AVISO:</strong> Esta é uma identificação preliminar e NÃO substitui consulta médica profissional.</div>
    ${(entry.resultado.cuidados || []).map((c) => `
      <div class="step" style="margin-top:8px">
        <div class="step-dot"></div>
        <div class="step-text">${c}</div>
      </div>`).join("")}
  </div>

  ${tf ? `
  <div class="section">
    <div class="section-title">Dados TensorFlow.js — Análise de Pixels</div>
    <div class="tf-grid">
      <div class="tf-box">
        <div class="tf-label">Score de Inflamação</div>
        <div class="tf-value" style="color:${tf.inflammationScore > 60 ? "#dc2626" : tf.inflammationScore > 35 ? "#d97706" : "#16a34a"}">${tf.inflammationScore}/100</div>
        <div class="bar-wrap"><div class="bar-fill" style="width:${tf.inflammationScore}%;background:${tf.inflammationScore > 60 ? "#dc2626" : tf.inflammationScore > 35 ? "#f59e0b" : "#16a34a"}"></div></div>
      </div>
      <div class="tf-box">
        <div class="tf-label">Brilho médio</div>
        <div class="tf-value">${tf.brightness}/255</div>
        <div class="bar-wrap"><div class="bar-fill" style="width:${(tf.brightness / 255) * 100}%;background:#f59e0b"></div></div>
      </div>
      <div class="tf-box"><div class="tf-label">RGB médio</div><div class="tf-value">R${tf.channels.r} G${tf.channels.g} B${tf.channels.b}</div></div>
      <div class="tf-box"><div class="tf-label">Índice de Vermelhidão</div><div class="tf-value">${tf.rednessIndex}</div></div>
      <div class="tf-box"><div class="tf-label">Irregularidade de Cor</div><div class="tf-value">${tf.colorIrregularity}</div></div>
      <div class="tf-box"><div class="tf-label">Manchas Escuras</div><div class="tf-value">${tf.darkSpotRatio}</div></div>
    </div>
    <div class="flags">
      ${Object.entries(tf.interpretation).map(([k, v]) => `
        <span class="flag" style="background:${v ? "#fef2f2" : "#f0fdf4"};color:${v ? "#dc2626" : "#16a34a"}">
          ${v ? "⚠" : "✓"} ${flagLabels[k] || k}
        </span>`).join("")}
    </div>
  </div>` : ""}

  <div class="footer">Gerado pelo SkinScan PRO · TensorFlow.js + Claude Vision · Este relatório não substitui avaliação médica profissional</div>
  <div class="no-print" style="text-align:center;margin-top:24px">
    <button onclick="window.print()" style="padding:10px 28px;background:#4f46e5;color:white;border:none;border-radius:8px;font-size:14px;cursor:pointer;font-weight:500">🖨️ Imprimir / Salvar como PDF</button>
  </div>
</body></html>`);
  w.document.close();
}
