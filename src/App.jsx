import { useEffect, useState } from "react";
import "./App.css";

import WeatherCharts from "./Charts/WeatherCharts";

import {
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
} from "./Services/weatherService";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import ThemeToggle from "./components/themeToggle";
import SearchHistory from "./components/SearchHistory";
import ErrorMessage from "./components/ErrorMessage";
import EmptyState from "./components/EmptyState";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history")) || []
  );

  useEffect(() => {
    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const fetchWeather = async (selectedCity = city) => {
    if (!selectedCity) {
      setError("Please enter city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const weatherResponse =
        await getCurrentWeather(selectedCity);

      const forecastResponse =
        await getForecast(selectedCity);

      setWeather(weatherResponse.data);

      const dailyForecast =
        forecastResponse.data.list.filter(
          (_, index) => index % 8 === 0
        );

      setForecast(dailyForecast);

      const updatedHistory = [
        selectedCity,
        ...history.filter((item) => item !== selectedCity),
      ].slice(0, 5);

      setHistory(updatedHistory);

      localStorage.setItem(
        "history",
        JSON.stringify(updatedHistory)
      );
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found");
      } else {
        setError("Something went wrong");
      }

      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          setLoading(true);

          const { latitude, longitude } =
            position.coords;

          const response =
            await getWeatherByCoords(
              latitude,
              longitude
            );

          setWeather(response.data);
          setCity(response.data.name);

          const forecastResponse =
            await getForecast(response.data.name);

          const dailyForecast =
            forecastResponse.data.list.filter(
              (_, index) => index % 8 === 0
            );

          setForecast(dailyForecast);

          setError("");
        } catch {
          setError("Unable to fetch location weather");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denied");
      }
    );
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("history");
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">

        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <h1 className="title">
          Weather Forecast App
        </h1>

        <SearchBar
          city={city}
          setCity={setCity}
          fetchWeather={fetchWeather}
          handleCurrentLocation={handleCurrentLocation}
        />

        <SearchHistory
          history={history}
          fetchWeather={fetchWeather}
          clearHistory={clearHistory}
        />

        {!weather && !loading && !error && (
          <EmptyState />
        )}

        {loading && <Loader />}

        {error && (
          <ErrorMessage
            error={error}
            fetchWeather={fetchWeather}
          />
        )}

        {weather && (
          <WeatherCard weather={weather} />
        )}

        {forecast.length > 0 && (
          <>
            {/* FORECAST SECTION */}
            <div className="forecast-section">
              <h2 className="section-title">
                5-Day Forecast
              </h2>

              <div className="forecast-grid">
                {forecast.map((item, index) => (
                  <ForecastCard
                    key={index}
                    item={item}
                  />
                ))}
              </div>
            </div>

            {/* CHARTS SECTION */}
            <WeatherCharts forecast={forecast} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;