import { WeatherContext } from '../context/Context';
import { useContext } from 'react';
import { getWeatherDescription } from "../usefulFunctions/weatherPresentation";

export default function Weather_Overview() {
  const { weatherData } = useContext(WeatherContext);
  const now = new Date();
  const currentHourIndex = Math.max(0, weatherData.hourly.time.findIndex(
    (time) => time.startsWith(now.toISOString().slice(0, 13))
  ));
  const currentDayIndex = Math.max(0, weatherData.daily.time.findIndex(
    (time) => time === now.toISOString().slice(0, 10)
  ));
  const temperature = Math.round(weatherData.hourly.temperature_2m[currentHourIndex]);
  const condition = getWeatherDescription(weatherData.daily.weather_code[currentDayIndex]);
  const precipitation = weatherData.daily.rain_sum[currentDayIndex];

  return (
    <section className="dashboard-hero" aria-label="Current weather">
      <div className="hero-copy">
        <p className="hero-eyebrow">Current conditions</p>
        <h1 className="hero-location">{weatherData.locationData}</h1>
        <p className="hero-date">
          {now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <div className="hero-temperature-row">
          <span className="hero-temperature">{temperature}°</span>
          <span className="hero-condition">
            {condition}
            <small>{precipitation ?? 0} mm precipitation today</small>
          </span>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="weather-orb" />
      </div>
    </section>
  );
}
