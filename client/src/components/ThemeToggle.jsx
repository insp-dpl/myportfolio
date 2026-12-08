import { useEffect, useState } from "react";

const KEY = "Alvin-portfolio-theme";

function savedTheme() {
  try {
    return localStorage.getItem(KEY) || "dark";
  } catch {
    return "dark";
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(savedTheme);
  const isLight = theme === "light";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* storage blocked */
    }
  }, [theme]);

  return (
    <button
      className="icon-btn theme-toggle"
      type="button"
      aria-pressed={isLight}
      aria-label="Light mode"
      onClick={() => setTheme(isLight ? "dark" : "light")}
    >
      <span className="theme-icon" aria-hidden="true">{isLight ? "\u263E" : "\u263C"}</span>
      <span className="theme-label">Light mode</span>
    </button>
  );
}
