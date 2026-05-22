function ForecastCard({ item }) {

  return (

    <div className="forecast-card">

      <p>
        {new Date(item.dt_txt).toLocaleDateString(
          "en-US",
          {
            weekday: "short",
          }
        )}
      </p>

      <img
        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
        alt=""
      />

      <h3>
        {Math.round(item.main.temp)}°C
      </h3>

      <p>
        {item.weather[0].main}
      </p>

    </div>
  );
}

export default ForecastCard;