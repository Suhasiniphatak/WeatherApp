function SearchBar({ city, setCity, searchWeather }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && searchWeather()}
      />

      <button onClick={searchWeather}>Search</button>
    </div>
  );
}

export default SearchBar;