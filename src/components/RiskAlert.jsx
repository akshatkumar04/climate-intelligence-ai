import styles from "./RiskAlert.module.css";

// Displays the heatwave risk level and advisory. Updates automatically
// whenever the riskLevel / advisory props change (i.e. when climate data changes).
function RiskAlert({ riskLevel, advisory, heatIndex }) {
  const riskStyleMap = {
    Safe: styles.safe,
    Moderate: styles.moderate,
    Extreme: styles.extreme,
  };

  return (
    <div className={`${styles.alertContainer} ${riskStyleMap[riskLevel] || ""}`}>
      <div className={styles.riskRow}>
        <span className={styles.riskLevel}>{riskLevel}</span>
        <span className={styles.heatIndex}>Heat Index: {heatIndex}°C</span>
      </div>

      {riskLevel === "Safe" && <p className={styles.advisory}>{advisory}</p>}
      {riskLevel === "Moderate" && <p className={styles.advisory}>{advisory}</p>}
      {riskLevel === "Extreme" && <p className={styles.advisory}>{advisory}</p>}
    </div>
  );
}

export default RiskAlert;
