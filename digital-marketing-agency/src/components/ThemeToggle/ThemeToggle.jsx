import "./ThemeToggle.css";

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      onClick={onToggle}
      type="button"
      aria-label="Toggle theme"
      className="themeToggle"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
