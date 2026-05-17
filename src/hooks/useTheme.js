import { useState, useMemo } from "react";

export function useTheme() {
  const [dark, setDark] = useState(false);

  const theme = useMemo(() => {
    const d = dark;
    return {
      dark: d,
      toggle: () => setDark((v) => !v),
      bg1:    d ? "#0f0f13" : "#ffffff",
      bg2:    d ? "#1a1a24" : "#f8f8fc",
      bg3:    d ? "#22222f" : "#f0f0f8",
      border: d ? "#2e2e3e" : "#e5e5ef",
      t1:     d ? "#f0f0f5" : "#111118",
      t2:     d ? "#a0a0b8" : "#555568",
      t3:     d ? "#5a5a72" : "#999aaa",
    };
  }, [dark]);

  return theme;
}
