import { useState, useEffect, useContext } from "react";
import { WeatherContext } from "../components/context/Context";
import { fetchData } from "./welcome";
import { DataStore } from "../api";
import { getTimeThemeName } from "../components/usefulFunctions/TimeTheme";
import SearchBar from "../components/usefulFunctions/searchBar";
import Weather_Overview from "../components/phases/Weather_Overview";
import Forecast from "../components/phases/Forecast";
import WeatherCard from "../components/other/other";
import CanvasComponent from "../components/phases/Phases";
import Instruction from "../components/instructions/instruction";

export function Information() {
  const [theme, setTheme] = useState(getTimeThemeName());
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");
  const { weatherData, setWeatherData } = useContext(WeatherContext);

  useEffect(() => {
    let active = true;
    const intervalId = setInterval(() => setTheme(getTimeThemeName()), 600000);

    async function load() {
      try {
        if (!weatherData?.hourly) {
          const location = (await DataStore.get("location")) || "Athens";
          const data = await fetchData(location);
          if (!data) throw new Error(`No weather data returned for ${location}.`);
          if (!active) return;
          setWeatherData(data);
        }
        if (active) setLoaded(true);
      } catch (error) {
        console.error("Unable to load weather.", error);
        if (active) setLoadError("Weather couldn't be loaded. Please return and try again.");
      }
    }

    load();

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, [weatherData, setWeatherData]);

  const handleLocation = async ({ data, location }) => {
    await DataStore.set("location", location);
    setWeatherData(data);
  };

  if (!loaded || !weatherData?.hourly) {
    return (
      <main className="weather-app" data-theme={theme}>
        <div className="weather-shell">
          <div className="weather-panel" role={loadError ? "alert" : "status"}>
            {loadError || "Finding your forecast..."}
            {loadError && <p><a href="/">Back to search</a></p>}
          </div>
        </div>
      </main>
    );
  }

  const now = new Date();
  const hourIndex = Math.max(0, weatherData.hourly.time.findIndex(
    (time) => time.startsWith(now.toISOString().slice(0, 13))
  ));
  const conditionCode = weatherData.daily.weather_code[0];
  const hourlyForecast = weatherData.hourly.time
    .slice(hourIndex, hourIndex + 6)
    .map((time, index) => ({
      time: index === 0
        ? "Now"
        : new Date(time).toLocaleTimeString(undefined, { hour: "numeric" }),
      temperature: Math.round(weatherData.hourly.temperature_2m[hourIndex + index]),
    }));

  return (
    <main className="weather-app" data-theme={theme}>
      <div className="weather-shell">
        <header className="topbar">
          <a className="brand" href="/" aria-label="CloudCover home">
            <span className="brand-mark" aria-hidden="true">☁</span>
            CLOUDCOVER
          </a>
          <p className="topbar-caption">Your daily forecast, in the moment</p>
          <SearchBar onLocation={handleLocation} />
        </header>

        <Weather_Overview />

        <div className="dashboard-content">
          <div className="dashboard-main">
            <section className="weather-panel">
              <div className="panel-heading">
                <h2 className="panel-title">Coming up</h2>
                <span className="panel-note">Next few hours</span>
              </div>
              <div className="hourly-list">
                {hourlyForecast.map((hour, index) => (
                  <div className="hourly-item" key={`${hour.time}-${index}`}>
                    <span>{hour.time}</span>
                    <span className="hourly-icon" aria-hidden="true">
                      {index === 0 ? "◉" : conditionCode === 0 ? "☀" : "☁"}
                    </span>
                    <span className="hourly-temperature">{hour.temperature}°</span>
                  </div>
                ))}
              </div>
            </section>

            <WeatherCard weatherData={weatherData} />

            <section className="weather-panel day-arc">
              <div className="panel-heading">
                <h2 className="panel-title">The sky right now</h2>
                <span className="panel-note">Daylight arc</span>
              </div>
              <CanvasComponent />
            </section>
          </div>

          <div className="dashboard-side">
            <Forecast weatherData={weatherData} />
            <section className="weather-panel guidance-card">
              <div className="panel-heading">
                <h2 className="panel-title">Weather guidance</h2>
                <span className="panel-note">For today</span>
              </div>
              <div className="advice-content">
                <Instruction weatherData={weatherData} />
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
