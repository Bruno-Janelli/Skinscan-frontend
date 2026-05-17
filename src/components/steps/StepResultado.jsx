import ResultView from "../ResultView";

export default function StepResultado({ loading, loadingMsg, resultado, tfData, sintomas, imageBase64, onReset, theme }) {
  const { bg2, bg3, border, t1, t2, t3 } = theme;
  const btnG = { width: "100%", padding: 12, fontSize: 14, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: `0.5px solid ${border}`, background: "transparent", color: t1 };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "48px 0" }}>
        <div style={{ position: "relative", width: 60, height: 60, margin: "0 auto 20px" }}>
          <div style={{ width: 60, height: 60, border: `3px solid ${border}`, borderTop: "3px solid #4f46e5", borderRadius: "50%", animation: "spin .8s linear infinite", position: "absolute" }} />
          <div style={{ width: 44, height: 44, border: `2px solid ${border}`, borderBottom: "2px solid #f97316", borderRadius: "50%", animation: "spin .6s linear infinite reverse", position: "absolute", top: 8, left: 8 }} />
        </div>
        <p style={{ color: t1, fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{loadingMsg || "Processando..."}</p>
        <p style={{ color: t3, fontSize: 12 }}>Análise multicamada em andamento</p>
      </div>
    );
  }

  if (resultado?.erro) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <p style={{ fontWeight: 500, color: t1, marginBottom: 6 }}>Não foi possível analisar</p>
        <p style={{ fontSize: 13, color: t2, marginBottom: 8 }}>Tente novamente.</p>
        {resultado.msg && (
          <p style={{ fontSize: 11, color: "#dc2626", background: "#fef2f2", padding: "6px 10px", borderRadius: 8, marginBottom: 12, wordBreak: "break-all" }}>
            {resultado.msg}
          </p>
        )}
        <button style={{ ...btnG, maxWidth: 200, margin: "0 auto" }} onClick={onReset}>Tentar novamente</button>
      </div>
    );
  }

  if (resultado) {
    const entry = {
      id:         Date.now(),
      date:       new Date().toISOString(),
      sintomas,
      resultado,
      tfData,
      imageThumb: imageBase64 ? `data:image/jpeg;base64,${imageBase64}` : null,
    };
    return (
      <div>
        <ResultView entry={entry} theme={theme} />
        <button style={{ ...btnG, marginTop: 4 }} onClick={onReset}>Nova análise</button>
      </div>
    );
  }

  return null;
}
