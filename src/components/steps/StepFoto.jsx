import { useRef } from "react";
import { IconImage } from "../Icons";

export default function StepFoto({ theme, image, onFileChange, onRemove, onBack, onNext }) {
  const fileRef = useRef();
  const { dark: d, bg2, bg3, border, t1, t2, t3 } = theme;

  const btnP = { width: "100%", padding: 13, fontSize: 15, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: "none", background: "#4f46e5", color: "white" };
  const btnG = { width: "100%", padding: 12, fontSize: 14, fontWeight: 500, cursor: "pointer", borderRadius: 12, border: `0.5px solid ${border}`, background: "transparent", color: t1 };

  return (
    <div>
      <p style={{ fontWeight: 500, fontSize: 16, color: t1, margin: "0 0 4px" }}>Foto da pele</p>
      <p style={{ fontSize: 13, color: t2, marginBottom: 16 }}>Necessária para análise TensorFlow.js de pixels.</p>

      <div
        onClick={() => fileRef.current.click()}
        style={{ border: `1.5px dashed ${border}`, borderRadius: 14, padding: "28px 20px", textAlign: "center", cursor: "pointer", background: bg2 }}
      >
        {image ? (
          <img src={image} alt="foto" style={{ maxWidth: "100%", maxHeight: 200, borderRadius: 10, objectFit: "cover" }} />
        ) : (
          <>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: bg3, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
              <IconImage color={t3} />
            </div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: t1 }}>Selecionar foto</p>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: t3 }}>JPG, PNG ou HEIC</p>
          </>
        )}
        <input ref={fileRef} type="file" accept="image/*" onChange={onFileChange} style={{ display: "none" }} />
      </div>

      {image && (
        <button onClick={onRemove} style={{ fontSize: 12, color: t3, background: "none", border: "none", cursor: "pointer", marginTop: 8 }}>
          Remover foto
        </button>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button style={{ ...btnG, flex: 1 }} onClick={onBack}>Voltar</button>
        <button style={{ ...btnP, flex: 2 }} onClick={onNext}>
          {image ? "Continuar →" : "Pular →"}
        </button>
      </div>
    </div>
  );
}
