// ── Urgency map ──────────────────────────────────────────────────────────────
export const urgMap = {
  rotina:  { label: "Rotina",  color: "#16a34a", bg: "#f0fdf4", bgD: "#0d2e1a", border: "#bbf7d0" },
  breve:   { label: "Breve",   color: "#d97706", bg: "#fffbeb", bgD: "#2d1f00", border: "#fde68a" },
  urgente: { label: "Urgente", color: "#dc2626", bg: "#fef2f2", bgD: "#2d0a0a", border: "#fecaca" },
};

// ── Gravity map ───────────────────────────────────────────────────────────────
export const gravMap = {
  leve:     { label: "Leve",     color: "#16a34a", bg: "#f0fdf4", bgD: "#0d2e1a" },
  moderada: { label: "Moderada", color: "#d97706", bg: "#fffbeb", bgD: "#2d1f00" },
  grave:    { label: "Grave",    color: "#dc2626", bg: "#fef2f2", bgD: "#2d0a0a" },
};

// ── TensorFlow flag labels ────────────────────────────────────────────────────
export const flagLabels = {
  highRedness:       "Alta vermelhidão",
  darkSpots:         "Manchas escuras",
  irregularTexture:  "Textura irregular",
  colorVariation:    "Variação de cor",
  lowBrightness:     "Baixo brilho",
};

// ── Anthropic model ───────────────────────────────────────────────────────────
export const CLAUDE_MODEL = "claude-sonnet-4-20250514";
