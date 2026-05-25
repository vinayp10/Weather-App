import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function WeatherCharts({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  const chartData = forecast.map((item) => ({
    day: new Date(item.dt_txt).toLocaleDateString(
      "en-US",
      {
        weekday: "short",
      }
    ),
    temp: item.main.temp,
    humidity: item.main.humidity,
    wind: item.wind.speed,
    pressure: item.main.pressure,
  }));

  const charts = [
    {
      title: "Temperature",
      dataKey: "temp",
      color: "#ff7b54",
    },
    {
      title: "Humidity",
      dataKey: "humidity",
      color: "#00bcd4",
    },
    {
      title: "Wind Speed",
      dataKey: "wind",
      color: "#4caf50",
    },
    {
      title: "Pressure",
      dataKey: "pressure",
      color: "#b388ff",
    },
  ];

  return (
    <div className="charts-section">

      <h2 className="section-title">
        Weather Analytics
      </h2>

      <div className="charts-grid">

        {charts.map((chart, index) => (

          <div className="chart-card" key={index}>

            <h3>{chart.title}</h3>

            <ResponsiveContainer
              width="100%"
              height={250}
            >
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="day" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey={chart.dataKey}
                  stroke={chart.color}
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>

          </div>

        ))}

      </div>
    </div>
  );
}

export default WeatherCharts;