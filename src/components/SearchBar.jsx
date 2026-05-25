function SearchBar({
  city,
  setCity,
  fetchWeather,
  handleCurrentLocation,
}) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyPress={(e) => {
          if (e.key === "Enter") {
            fetchWeather();
          }
        }}
      />
      <button onClick={fetchWeather}>Search</button>
      <button onClick={handleCurrentLocation}>
        📍 Current Location
      </button>
    </div>
  );
}

export default SearchBar;
