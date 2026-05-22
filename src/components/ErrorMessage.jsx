function ErrorMessage({ error, fetchWeather }) {

  return (

    <div className="error-box">

      <h2>⚠ {error}</h2>

      <button onClick={fetchWeather}>
        Try Again
      </button>

    </div>
  );
}

export default ErrorMessage;