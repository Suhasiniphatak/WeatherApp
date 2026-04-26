import { useState } from "react";
import SearchBar from "./SearchBar";
import ForecastCard from "./ForecastCard";
import { getWeatherData } from "../services/api";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = "d04be52555d999c5e2b6670d32344abe";

  const searchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");

    const data = await getWeatherData(city, apiKey);

    if (data.cod !== "200") {
      setError("City not found");
      setWeather(null);
      setLoading(false);
      return;
    }

    setWeather(data);
    setLoading(false);
  };

  const forecastDays = weather?.list?.filter(
    (_, index) => index % 8 === 0
  );

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        searchWeather={searchWeather}
      />

      {loading && <p className="loading">Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <>
          <div className="main-card">
            <h2>{weather.city.name}</h2>
            <h1>{weather.list[0].main.temp}°C</h1>
            <p>{weather.list[0].weather[0].main}</p>
          </div>

          <div className="forecast-container">
            {forecastDays.map((day, index) => (
              <ForecastCard key={index} day={day} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Weather;