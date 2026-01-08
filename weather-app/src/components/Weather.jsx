import { useState } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "8d4c791f86755e691b14a80824dd3ab1";

  const getWeather = async () => {
    if (!city.trim()) return;

    try {
      setError("");
      setWeather(null);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "City not found");
        return;
      }

      setWeather(data);
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="weather">
      <h2>Weather App 🌤️</h2>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && getWeather()}
      />

      <button onClick={getWeather} disabled={!city.trim()}>
        Get Weather
      </button>

      {error && <p className="error">{error}</p>}

      {weather && weather.main && (
        <div className="result">
          <h3>{weather.name}</h3>
          <p>🌡️ Temp: {weather.main.temp} °C</p>
          <p>☁️ Weather: {weather.weather[0].description}</p>
          <p>💨 Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
