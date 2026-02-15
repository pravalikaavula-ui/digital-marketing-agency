import Navigation from "../Navigation/Navigation";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

export default function Header({ theme, onToggleTheme }) {
  return (
    <header
      style={{
        padding: 16,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: 1100,
          margin: "0 auto",
          gap: 12,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 18, color: "var(--text)" }}>
          Elevate Digital
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Navigation />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
