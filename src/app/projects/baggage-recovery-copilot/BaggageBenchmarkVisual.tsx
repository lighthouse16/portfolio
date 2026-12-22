import styles from "./BaggageBenchmarkVisual.module.css";

export default function BaggageBenchmarkVisual() {
  return (
    <div className={styles.wrap} aria-label="Offline serialized AI context payload comparison">
      <div className={styles.row}>
        <div className={styles.labelLine}>
          <span className={styles.name}>Full operational snapshot</span>
          <span className={styles.value}>1,000 bag records · 2,428,520 B (2.43 MB)</span>
        </div>
        <div className={styles.track} aria-hidden="true">
          <div className={styles.barFull} />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.labelLine}>
          <span className={styles.name}>Sanitized Copilot context</span>
          <span className={styles.value}>7 flights + 24 priority bags · 13,323 B (13.3 KB)</span>
        </div>
        <div className={styles.track} aria-hidden="true">
          <div className={styles.barCompact} />
        </div>
      </div>

      <p className={styles.summary}>
        <strong>99.45% smaller UTF-8 JSON payload</strong> (0.55% of original size) ·{" "}
        <strong>Read cache:</strong> 100 concurrent reads for one key → 1 upstream loader execution.
      </p>
    </div>
  );
}
