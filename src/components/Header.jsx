import { IconLogo, IconClock, IconMoon, IconSun } from "./Icons";

export default function Header({ theme, historyCount, onHistoryClick }) {
  const { dark: d, border, t1, t2, t3, toggle } = theme;

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg,#4f46e5,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconLogo />
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: 18, color: t1 }}>SkinScan</p>
            <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 20, background: "linear-gradient(90deg,#4f46e5,#7c3aed)", color: "white" }}>PRO</span>
          </div>
          <p style={{ margin: 0, fontSize: 11, color: t3 }}>TensorFlow.js + Claude Vision</p>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* History button */}
        <button
          onClick={onHistoryClick}
          style={{ position: "relative", background: "none", border: `0.5px solid ${border}`, borderRadius: 10, padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, color: t2, fontSize: 12 }}
        >
          <IconClock color={t2} size={14} />
          Histórico
          {historyCount > 0 && (
            <span style={{ position: "absolute", top: -5, right: -5, width: 16, height: 16, borderRadius: "50%", background: "#4f46e5", color: "white", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {historyCount}
            </span>
          )}
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={toggle}
          style={{ width: 44, height: 26, borderRadius: 13, border: "none", cursor: "pointer", background: d ? "#4f46e5" : "#e5e5ef", position: "relative", transition: "background .25s" }}
        >
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: d ? 21 : 3, transition: "left .25s", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {d ? <IconMoon /> : <IconSun />}
          </div>
        </button>
      </div>
    </div>
  );
}
