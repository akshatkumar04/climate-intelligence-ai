import styles from "./TemperatureHistory.module.css";

// Reusable table showing recent hourly temperature readings for a city
function TemperatureHistory({ history }) {
  return (
    <div className={styles.historyContainer}>
      <h3 className={styles.title}>Recent Temperature Monitoring</h3>

      {history.length === 0 ? (
        <p className={styles.noData}>No historical data available.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Time</th>
              <th>Temperature</th>
            </tr>
          </thead>
          <tbody>
            {history.map((entry, index) => (
              <tr key={index}>
                <td>{entry.time}</td>
                <td>{entry.temperature}°C</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TemperatureHistory;
