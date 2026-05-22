function SearchHistory({ history, fetchWeather, clearHistory }) {

  if (history.length === 0) return null;

  return (

    <div className="history">

      <div className="history-header">
        <h3>Recent Searches</h3>
        <button className="clear-btn" onClick={clearHistory}>
          Clear History
        </button>
      </div>

      <div className="history-list">

        {history.map((item, index) => (

          <button
            key={index}
            onClick={() => fetchWeather(item)}
          >
            {item}
          </button>

        ))}

      </div>

    </div>
  );
}

export default SearchHistory;