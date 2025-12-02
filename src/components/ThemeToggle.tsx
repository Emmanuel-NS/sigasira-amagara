import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/theme/ThemeContext";

export function ThemeToggle() {
  const { mode, toggle } = useTheme();
  const isDark = mode === "dark";
  const palette = isDark
    ? {
        background: "var(--surface-strong)",
        text: "#f8fff9",
        border: "rgba(255,255,255,0.3)"
      }
    : {
        background: "#ffffff",
        text: "#0f2a1d",
        border: "rgba(12,92,60,0.25)"
      };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      aria-pressed={isDark}
      style={{
        borderRadius: 999,
        border: `1px solid ${palette.border}`,
        background: palette.background,
        color: palette.text,
        padding: "0.4rem 0.9rem",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.35rem",
        minWidth: 0,
        whiteSpace: "nowrap",
        justifyContent: "center",
        cursor: "pointer",
        transition: "var(--transition-base)",
        boxShadow: "var(--shadow-soft)"
      }}
    >
      {isDark ? <Moon size={16} color={palette.text} /> : <Sun size={16} color="#f68e32" />}
      <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.4 }}>{isDark ? "Dark Mode" : "Light Mode"}</span>
    </button>
  );
}
