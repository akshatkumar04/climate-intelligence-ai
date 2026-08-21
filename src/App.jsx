import { useState, useEffect } from "react";
import styles from "./App.module.css";
import cities from "./data/cities.js";
import { fetchClimateData, extractRecentHistory } from "./utils/weatherApi.js";
import {
  calculateHeatIndex,
  classifyRisk,
  getWeatherCondition,
  formatTimestamp,
} from "./utils/climateUtils.js";

import CitySelector from "./components/CitySelector.jsx";
import ClimateSummary from "./components/ClimateSummary.jsx";
import TemperatureHistory from "./components/TemperatureHistory.jsx";
import RiskAlert from "./components/RiskAlert.jsx";
import Loading from "./components/Loading.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";

function App() {
  const [selectedCity, setSelectedCity] = useState("Mumbai");
  const [climateData, setClimateData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadClimateData = async (cityName) => {
    const city = cities.find((c) => c.name === cityName);
    if (!city) return;

    setLoading(true);
    setError(null);

    try {
      const data = await fetchClimateData(city.latitude, city.longitude);

      const temperature = data.current.temperature_2m;
      const humidity = data.current.relative_humidity_2m;
      const windSpeed = data.current.wind_speed_10m;
      const rainfall = data.current.precipitation;
      const weatherCondition = getWeatherCondition(data.current.weather_code);
      const heatIndex = calculateHeatIndex(temperature, humidity);
      const now = new Date();

      setClimateData({
        city: cityName,
        temperature,
        humidity,
        windSpeed,
        rainfall,
        weatherCondition,
        heatIndex,
        lastUpdated: formatTimestamp(now),
      });

      setHistory(extractRecentHistory(data.hourly));
      setLastUpdated(now);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Network error. Please check your connection and try again."
          : "Unable to retrieve climate data. Please try again."
      );
      setClimateData(null);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on initial load and whenever the selected city changes
  useEffect(() => {
    loadClimateData(selectedCity);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCity]);

  const handleCityChange = (cityName) => {
    setSelectedCity(cityName);
  };

  const handleRefresh = () => {
    loadClimateData(selectedCity);
  };

  const risk = climateData ? classifyRisk(climateData.heatIndex) : null;

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Climate Intelligence AI</h1>
        <p className={styles.subtitle}>
          Smart Heatwave Monitoring &amp; Early Warning Dashboard
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.controls}>
          <CitySelector
            cities={cities}
            selectedCity={selectedCity}
            onCityChange={handleCityChange}
          />
          <button
            className={styles.refreshButton}
            onClick={handleRefresh}
            disabled={loading}
          >
            Refresh Data
          </button>
        </section>

        {loading && <Loading />}

        {!loading && error && (
          <ErrorMessage message={error} onRetry={handleRefresh} />
        )}

        {!loading && !error && !climateData && (
          <p className={styles.emptyState}>
            No climate data available yet. Select a city to begin.
          </p>
        )}

        {!loading && !error && climateData && risk && (
          <div className={styles.dashboardGrid}>
            <ClimateSummary climateData={climateData} />
            <RiskAlert
              riskLevel={risk.level}
              advisory={risk.advisory}
              heatIndex={climateData.heatIndex}
            />
            <TemperatureHistory history={history} />
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <p>Data source: Open-Meteo API</p>
      </footer>
    </div>
  );
}

export default App;
