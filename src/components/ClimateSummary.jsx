import styles from "./ClimateSummary.module.css";

// Displays climate parameters for the selected city. Purely presentational -
// all data arrives through props, no API calls happen here.
function ClimateSummary({ climateData }) {
  const {
    city,
    temperature,
    humidity,
    windSpeed,
    rainfall,
    weatherCondition,
    heatIndex,
    lastUpdated,
  } = climateData;

  return (
    <div className={styles.summaryContainer}>
      <div className={styles.headerRow}>
        <h2 className={styles.cityName}>{city}</h2>
        <span className={styles.condition}>{weatherCondition}</span>
      </div>

      <div className={styles.cardsGrid}>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Temperature</span>
          <span className={styles.cardValue}>{temperature}°C</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Humidity</span>
          <span className={styles.cardValue}>{humidity}%</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Wind Speed</span>
          <span className={styles.cardValue}>{windSpeed} km/h</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Rainfall</span>
          <span className={styles.cardValue}>{rainfall} mm</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Heat Index</span>
          <span className={styles.cardValue}>{heatIndex}°C</span>
        </div>
      </div>

      <p className={styles.lastUpdated}>Last Updated: {lastUpdated}</p>
    </div>
  );
}

export default ClimateSummary;
