import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactAnimatedWeather from "react-animated-weather";

function Forecast({ weather }) {
  const { data } = weather;
  const [forecastData, setForecastData] = useState([]);
  const [isCelsius, setIsCelsius] = useState(true);

  useEffect(() => {
    const fetchForecastData = async () => {
      const apiKey = "b03a640e5ef6980o4da35b006t5f2942";
      const url = `https://api.shecodes.io/weather/v1/forecast?query=${data.city}&key=${apiKey}&units=metric`;

      try {
        const response = await axios.get(url);
        setForecastData(response.data.daily);
      } catch (error) {
        console.error("Error fetching forecast data:", error);
      }
    };

    fetchForecastData();
  }, [data.city]);

  // --- Utility Functions ---
  const formatDay = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      weekday: "short",
    });
  };

  const getCurrentDate = () =>
    new Date().toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const toggleTemperatureUnit = () => setIsCelsius((prev) => !prev);

  const convertToFahrenheit = (celsius) => Math.round((celsius * 9) / 5 + 32);

  const renderTemperature = (temperature) =>
    isCelsius ? Math.round(temperature) : convertToFahrenheit(temperature);

  // --- UI ---
  return (
    <div className="forecast-wrapper">
      {/* City & Date */}
      <div className="city-header">
        <h2>
          {data.city}, <span>{data.country}</span>
        </h2>
        <span className="current-date">{getCurrentDate()}</span>
      </div>

      {/* Current Temperature */}
      <div className="temp-section">
        {data.condition.icon_url && (
          <img
            src={data.condition.icon_url}
            alt={data.condition.description}
            className="temp-icon"
          />
        )}

        <div className="temp-value">
          {renderTemperature(data.temperature.current)}
          <sup className="temp-unit" onClick={toggleTemperatureUnit}>
            {isCelsius ? "°C" : "°F"} | {isCelsius ? "°F" : "°C"}
          </sup>
        </div>
      </div>

      {/* Weather Description */}
      <p className="weather-description">{data.condition.description}</p>

      {/* Wind & Humidity Info */}
      <div className="weather-info">
        <div className="col">
          <ReactAnimatedWeather icon="WIND" size="40" />
          <div>
            <p className="wind">{data.wind.speed} m/s</p>
            <p>Wind speed</p>
          </div>
        </div>

        <div className="col">
          <ReactAnimatedWeather icon="RAIN" size="40" />
          <div>
            <p className="humidity">{data.temperature.humidity}%</p>
            <p>Humidity</p>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="forecast">
        <h3>5-Day Forecast:</h3>
        <div className="forecast-container">
          {forecastData.slice(0, 5).map((day) => (
            <div className="day" key={day.time}>
              <p className="day-name">{formatDay(day.time)}</p>
              {day.condition.icon_url && (
                <img
                  className="day-icon"
                  src={day.condition.icon_url}
                  alt={day.condition.description}
                />
              )}
              <p className="day-temperature">
                {Math.round(day.temperature.minimum)}° /{" "}
                <span>{Math.round(day.temperature.maximum)}°</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Forecast;
