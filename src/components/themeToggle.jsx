function ThemeToggle({ darkMode, setDarkMode }) {

  return (

    <div className="theme-toggle">

      <button
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? " Light" : " Dark"}
      </button>

    </div>
  );
}

export default ThemeToggle;