import { getWeatherDescription, getWeatherIcon } from "../usefulFunctions/weatherPresentation";

export default function Forecast({weatherData}) {
    const days = weatherData.daily.time.map((date, index) => {
        const day = new Date(`${date}T12:00:00`);
        return {
            day: index === 0
                ? "Today"
                : day.toLocaleDateString(undefined, { weekday: "short" }),
            description: getWeatherDescription(weatherData.daily.weather_code[index]),
            icon: getWeatherIcon(weatherData.daily.weather_code[index]),
            tempHigh: Math.round(weatherData.daily.temperature_2m_max[index]),
            tempLow: Math.round(weatherData.daily.temperature_2m_min[index])
        }
    });

    return (
        <section className="weather-panel">
            <div className="panel-heading">
                <h2 className="panel-title">7-day forecast</h2>
                <span className="panel-note">High / low</span>
            </div>
            <div className="forecast-list">
                {days.map((day) => (
                    <div className="forecast-row" key={day.day}>
                        <span className="forecast-day">{day.day}</span>
                        <span className="forecast-icon" aria-label={day.description}>{day.icon}</span>
                        <span className="forecast-description">{day.description}</span>
                        <span className="forecast-temperatures">
                            {day.tempHigh}°<span className="forecast-low">{day.tempLow}°</span>
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}