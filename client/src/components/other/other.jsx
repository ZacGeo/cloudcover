const WeatherCard = ({ weatherData }) => {
  if (!weatherData) {
    return <div>Loading...</div>;
  }

  const currentTime = new Date();
  const currentHourIndex = Math.max(0, weatherData.hourly.time.findIndex(
    (time) => time.startsWith(currentTime.toISOString().slice(0, 13))
  ));

  const currentHourlyData = {
    temperature2m: weatherData.hourly.temperature_2m[currentHourIndex],
    windSpeed10m: weatherData.hourly.wind_speed_10m[currentHourIndex],
  };

  const currentDayIndex = Math.max(0, weatherData.daily.time.findIndex(
    (time) => time === currentTime.toISOString().slice(0, 10)
  ));
  const currentDailyData = {
    uvIndexMax: weatherData.daily.uv_index_max[currentDayIndex],
    rainSum: weatherData.daily.rain_sum[currentDayIndex],
  };

  const metrics = [
    { label: "Air temperature", value: `${Math.round(currentHourlyData.temperature2m)}°` },
    { label: "Wind", value: `${Math.round(currentHourlyData.windSpeed10m)} km/h` },
    { label: "Precipitation", value: `${currentDailyData.rainSum ?? 0} mm` },
    { label: "UV index", value: currentDailyData.uvIndexMax ?? "—" },
  ];

  return (
    <section className="weather-panel" aria-label="Weather details">
      <div className="panel-heading">
        <h2 className="panel-title">Today at a glance</h2>
      </div>
      <div className="weather-metrics">
        {metrics.map((metric) => (
          <div className="metric-item" key={metric.label}>
            <span className="metric-label">{metric.label}</span>
            <span className="metric-value">{metric.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WeatherCard;
