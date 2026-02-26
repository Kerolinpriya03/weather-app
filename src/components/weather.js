import React, { useState } from "react";
import axios from "axios";
import "../styles/weather.css";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "YOUR_API_KEY_HERE";

  const getWeather = async () => {
    if (!city) return;

    try {
      setError("");

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b3973f52fe7326c591be9e83b6a0ea3f`
      );

      setWeather(response.data);
    } catch (err) {
      setWeather(null);
      setError("City not found or API error!");
    }
  };

  return (
    <div className="weather-container">
      <h1>🌤 Weather Report</h1>

      {/* Search Section */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>
      </div>

      {/* Error Handling */}
      {error && <p className="error">{error}</p>}

      {/* Weather Display */}
     {weather && (
  <div className="weather-card">
    <h2>{weather.name}</h2>

    <img
      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
      alt="weather icon"
    />

    <p>🌡 Temp: {weather.main.temp}°C</p>
    <p>☁ Weather: {weather.weather[0].description}</p>
    const icon = weather.weather[0].icon;
    <p>💧 Humidity: {weather.main.humidity}%</p>
    <p>🌬 Wind: {weather.wind.speed} m/s</p>
  </div>
)}
    </div>
  );
};

export default Weather;