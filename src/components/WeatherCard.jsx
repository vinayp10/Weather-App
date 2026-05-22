function WeatherCard({ weather }) {

  return (

    <div className="weather-card">

      <div className="weather-left">

        <h2>
          {weather.name}, {weather.sys.country}
        </h2>

        <p>{new Date().toDateString()}</p>

        <div className="temp-section">

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt=""
          />

          <h1>
            {Math.round(weather.main.temp)}°C
          </h1>

        </div>

        <p className="condition">
          {weather.weather[0].main}
        </p>

      </div>

      <div className="weather-right">

        <div className="info-box">
          <h3>Humidity</h3>
          <p>{weather.main.humidity}%</p>
        </div>

        <div className="info-box">
          <h3>Wind</h3>
          <p>{weather.wind.speed} km/h</p>
        </div>

        <div className="info-box">
          <h3>Feels Like</h3>
          <p>{Math.round(weather.main.feels_like)}°C</p>
        </div>

        <div className="info-box">
          <h3>Pressure</h3>
          <p>{weather.main.pressure} hPa</p>
        </div>

      </div>

    </div>
  );
}

export default WeatherCard;