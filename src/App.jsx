import { useState, useRef } from "react";
import { useTheme }   from "./hooks/useTheme";
import { useHistory } from "./hooks/useHistory";
import { analyzeImageTF, waitForImage } from "./utils/tensorflow";
import { runDiagnosis }  from "./utils/claude";

import Header       from "./components/Header";
import HistoryView  from "./components/HistoryView";
import StepInicio   from "./components/steps/StepInicio";
import StepFoto     from "./components/steps/StepFoto";
import StepSintomas from "./components/steps/StepSintomas";
import StepResultado from "./components/steps/StepResultado";

const ALLOWED_MIME = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export default function App() {
  const theme   = useTheme();
  const { history, addEntry, removeEntry, wipeHistory } = useHistory();

  const [view,        setView]        = useState("app");   // "app" | "history"
  const [step,        setStep]        = useState("inicio"); // inicio | foto | sintomas | resultado
  const [image,       setImage]       = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [imageMime,   setImageMime]   = useState("image/jpeg");
  const [sintomas,    setSintomas]    = useState("");
  const [loading,     setLoading]     = useState(false);
  const [loadingMsg,  setLoadingMsg]  = useState("");
  const [resultado,   setResultado]   = useState(null);
  const [tfData,      setTfData]      = useState(null);

  const imgRef = useRef();

  // ── File handling ───────────────────────────────────────────────────────────
  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
    setTfData(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      const mime   = result.split(";")[0].replace("data:", "");
      setImageMime(ALLOWED_MIME.includes(mime) ? mime : "image/jpeg");
      setImageBase64(result.split(",")[1]);
    };
    reader.readAsDataURL(file);
  }

  function removeImage() {
    setImage(null);
    setImageBase64(null);
  }

  // ── Analysis ────────────────────────────────────────────────────────────────
  async function analisar() {
    setLoading(true);
    setStep("resultado");
    let tf = null;

    try {
      // 1. TensorFlow pixel analysis
      if (imageBase64 && imgRef.current) {
        setLoadingMsg("⚡ TensorFlow.js analisando pixels...");
        imgRef.current.src = `data:${imageMime};base64,${imageBase64}`;
        await waitForImage(imgRef.current);
        tf = await analyzeImageTF(imgRef.current);
        setTfData(tf);
      }

      // 2. Claude vision + diagnosis
      setLoadingMsg("🔬 Claude interpretando dados...");
      const parsed = await runDiagnosis({ imageBase64, imageMime, sintomas, tfData: tf });
      setResultado(parsed);

      // 3. Persist to history
      addEntry({
        id:         Date.now(),
        date:       new Date().toISOString(),
        sintomas,
        resultado:  parsed,
        tfData:     tf,
        imageThumb: imageBase64 ? `data:${imageMime};base64,${imageBase64}` : null,
      });
    } catch (err) {
      console.error("Erro análise:", err);
      setResultado({ erro: true, msg: err.message });
    }

    setLoading(false);
    setLoadingMsg("");
  }

  function reiniciar() {
    setStep("inicio");
    setImage(null);
    setImageBase64(null);
    setSintomas("");
    setResultado(null);
    setTfData(null);
  }

  // ── Theme shorthands ────────────────────────────────────────────────────────
  const { dark: d, bg1, bg2, bg3, border, t1, t2, t3 } = theme;

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 460, margin: "0 auto", padding: "1.5rem 1rem", fontFamily: "var(--font-sans, system-ui, sans-serif)", background: bg1, minHeight: "100vh", borderRadius: 16, transition: "background .3s" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>

      {/* Hidden img element for TensorFlow */}
      {image && <img ref={imgRef} src={image} crossOrigin="anonymous" style={{ display: "none" }} alt="tf-src" />}

      <Header
        theme={theme}
        historyCount={history.length}
        onHistoryClick={() => setView("history")}
      />

      {/* Tech badges */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
        {[
          { label: "TensorFlow.js", color: "#f97316", icon: "⚡" },
          { label: "Pixel Analysis", color: "#3b82f6", icon: "🔬" },
          { label: "Claude Vision",  color: "#7c3aed", icon: "👁️" },
        ].map((b, i) => (
          <span key={i} style={{ fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 20, border: `0.5px solid ${b.color}40`, color: b.color, background: `${b.color}15` }}>
            {b.icon} {b.label}
          </span>
        ))}
      </div>

      {/* Disclaimer banner */}
      <div style={{ background: d ? "#2d1f00" : "#fffbeb", border: `0.5px solid ${d ? "#5a3a00" : "#fde68a"}`, borderRadius: 10, padding: "9px 13px", fontSize: 12, color: d ? "#f59e0b" : "#92400e", marginBottom: 20, display: "flex", gap: 8, alignItems: "flex-start" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.2" style={{ flexShrink: 0, marginTop: 1 }}>
          <path d="m10.29 3.86-8.29 14A2 2 0 0 0 3.72 21h16.56a2 2 0 0 0 1.72-3.14l-8.29-14a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
        <span>Diagnóstico preliminar. Não substitui avaliação médica profissional.</span>
      </div>

      {/* Main content */}
      {view === "history" ? (
        <HistoryView
          history={history}
          onBack={() => setView("app")}
          onDelete={removeEntry}
          onClear={wipeHistory}
          theme={theme}
        />
      ) : (
        <>
          {step === "inicio"    && <StepInicio   theme={theme} onNext={() => setStep("foto")} />}
          {step === "foto"      && <StepFoto     theme={theme} image={image} onFileChange={handleFileChange} onRemove={removeImage} onBack={() => setStep("inicio")} onNext={() => setStep("sintomas")} />}
          {step === "sintomas"  && <StepSintomas theme={theme} sintomas={sintomas} onChange={setSintomas} onBack={() => setStep("foto")} onAnalyze={analisar} hasImage={!!imageBase64} />}
          {step === "resultado" && <StepResultado theme={theme} loading={loading} loadingMsg={loadingMsg} resultado={resultado} tfData={tfData} sintomas={sintomas} imageBase64={imageBase64} onReset={reiniciar} />}
        </>
      )}
    </div>
  );
}
