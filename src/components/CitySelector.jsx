import styles from "./CitySelector.module.css";

// Reusable dropdown for selecting a city. Receives data and behaviour via props.
function CitySelector({ cities, selectedCity, onCityChange }) {
  const handleChange = (event) => {
    onCityChange(event.target.value);
  };

  return (
    <div className={styles.selectorWrapper}>
      <label htmlFor="city-select" className={styles.label}>
        Select City
      </label>
      <select
        id="city-select"
        className={styles.select}
        value={selectedCity}
        onChange={handleChange}
      >
        {cities.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;
