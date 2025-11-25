import { useState, useEffect } from "react";
import "./Weather.css";

export default function Weather() {
  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState(null);

  const API_KEY = "67679927af4483dea58abbc8a26a28b3";  // Replace with your key

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => setWeather(data));
  }, [city]);

  return (
    <div className="weather-box">
      <h2>Weather App</h2>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />

      {weather && (
        <div className="weather-info">
          <h3>{weather.name}</h3>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}
