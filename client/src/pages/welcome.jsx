import { getTimeThemeName } from "../components/usefulFunctions/TimeTheme";
import { useState, useEffect, useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { WeatherContext } from "../components/context/Context";
import { DataStore } from "../api";
import { Animation } from "../components/eve/Eve";

export const fetchData = async (loc) => {
  try {
    console.log("Fetching weather data at location: " + loc);
    const nameResult = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${loc}&count=5&language=en&format=json`
    );
    const nameData = await nameResult.json();
    console.log(nameData);
    if (!nameData || !nameData.results) {
      console.warn("Error: Location data not found");
      return;
    }

    const { latitude, longitude, name: locName } = nameData.results[0];

    // Elsewhere, there are results
    const locResult = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,cloud_cover,visibility,wind_speed_10m,wind_speed_80m,wind_direction_10m,wind_direction_80m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunshine_duration,uv_index_max,rain_sum,snowfall_sum&timezone=auto`

    );
    const locData = await locResult.json();

    return { ...locData, locationData: locName };
  } catch (e) {
    console.error(e);
  }
};

export const Welcome = () => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [location, setLocation] = useState("Athens");
  const [theme, setTheme] = useState(getTimeThemeName());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setWeatherData } = useContext(WeatherContext);

  const navigate = useNavigate();
  const handleAnimationEnd = useCallback(() => setShowAnimation(false), []);

  useEffect(() => {
    let active = true;
    const intervalId = setInterval(() => setTheme(getTimeThemeName()), 600000);

    async function loadLocation() {
      try {
        const savedLocation = await DataStore.get("location");
        if (!savedLocation) {
          await DataStore.set("location", "Athens");
        }
        if (active && savedLocation) setLocation(savedLocation);
      } catch (loadError) {
        console.error("Unable to load the saved location.", loadError);
        if (active) setError("Your saved location couldn't be loaded. Enter a city to continue.");
      }
    }

    loadLocation();

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const requestedLocation = location.trim();
    if (!requestedLocation) {
      setError("Enter a city or town to see its weather.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await fetchData(requestedLocation);
      if (!data) {
        setError("We couldn't find that location. Check the spelling and try again.");
        return;
      }
      await DataStore.set("location", requestedLocation);
      setWeatherData(data);
      navigate("/information");
    } catch (submitError) {
      console.error("Unable to load weather for the requested location.", submitError);
      setError("Weather couldn't be loaded right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (showAnimation) {
    return <Animation onEnd={handleAnimationEnd} />;
  }

  return (
    <main className="welcome-page" data-theme={theme}>
      <section className="welcome-card">
        <div className="welcome-copy">
          <a className="brand" href="/" aria-label="CloudCover home">
            <span className="brand-mark" aria-hidden="true">☁</span>
            CLOUDCOVER
          </a>
          <p className="section-eyebrow" style={{ marginTop: 42 }}>A little closer to the sky</p>
          <h1 className="welcome-title">Your weather,<br />beautifully clear.</h1>
          <p className="welcome-description">
            Find the forecast for wherever you are. A thoughtful daily outlook, useful conditions, and a little guidance for the day ahead.
          </p>
          <form className="welcome-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="welcome-input"
              placeholder="Enter a city"
              aria-label="City to check the weather for"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />
            <button className="welcome-submit" type="submit" disabled={loading}>
              {loading ? "Finding..." : "Explore weather"}
            </button>
          </form>
          {error && <p className="welcome-error" role="alert">{error}</p>}
          <p className="welcome-footnote">Your last searched location is remembered on this device.</p>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="weather-orb" />
        </div>
      </section>
    </main>
  );
};
