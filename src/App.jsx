import { useState } from "react";
import axios from "axios";

import "./App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  // Fetch Weather
  const fetchWeather = async () => {

    if (!city) {
      setError("Please enter city name");
      return;
    }

    try {

      setLoading(true);
      setError("");

      // Current Weather API
      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      setWeather(weatherResponse.data);

      // 5 Day Forecast API
      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      );

      // Every 8th item = next day forecast
      const dailyForecast = forecastResponse.data.list.filter(
        (item, index) => index % 8 === 0
      );

      setForecast(dailyForecast);

    } catch (err) {

      console.log(err);

      if (err.response?.status === 404) {
        setError("City not found");
      } else if (err.response?.status === 401) {
        setError("Invalid API Key");
      } else {
        setError("Something went wrong");
      }

      setWeather(null);

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className={darkMode ? "app dark" : "app"}>

    
      <div className="theme-toggle">

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

      </div>

      <div className="container">

        {/* Title */}
        <h1 className="title">
          Check the weather around you
        </h1>

        {/* Search */}
        <SearchBar
          city={city}
          setCity={setCity}
          fetchWeather={fetchWeather}
        />

        {/* Loading */}
        {loading && <Loader />}

        {/* Error */}
        {error && (
          <div className="error-box">

            <h2>⚠ {error}</h2>

            <button onClick={fetchWeather}>
              Try Again
            </button>

          </div>
        )}

        {/* Weather Card */}
        {weather && (
          <WeatherCard weather={weather} />
        )}

        {/* Forecast */}
        {forecast.length > 0 && (

          <div className="forecast-container">

            <h2>5-Day Forecast</h2>

            <div className="forecast-grid">

              {forecast.map((item, index) => (

                <div className="forecast-card" key={index}>

                  <p>
                    {new Date(item.dt_txt).toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
                  </p>

                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                    alt=""
                  />

                  <h3>
                    {Math.round(item.main.temp)}°C
                  </h3>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default App;