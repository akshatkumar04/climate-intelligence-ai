import styles from "./ErrorMessage.module.css";

function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.errorContainer}>
      <p className={styles.errorText}>
        {message || "Unable to retrieve climate data. Please try again."}
      </p>
      {onRetry && (
        <button className={styles.retryButton} onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
