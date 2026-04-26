function ForecastCard({ day }) {
  return (
    <div className="forecast-card">
      <h3>{new Date(day.dt_txt).toDateString().slice(0, 10)}</h3>

      <img
        src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
        alt="weather icon"
      />

      <p>{day.main.temp}°C</p>
      <p>{day.weather[0].main}</p>
    </div>
  );
}

export default ForecastCard;