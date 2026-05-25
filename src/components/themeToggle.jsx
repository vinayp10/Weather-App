function ThemeToggle({
  darkMode,
  setDarkMode,
}) {
  return (
    <div className="theme-toggle">
      <button
        className="toggle-btn"
        onClick={() =>
          setDarkMode(!darkMode)
        }
      >
        <span className="toggle-icon">
          {darkMode ? "☀" : "🌙"}
        </span>

        <span>
          {darkMode
            ? "Light Mode"
            : "Dark Mode"}
        </span>
      </button>
    </div>
  );
}

export default ThemeToggle;