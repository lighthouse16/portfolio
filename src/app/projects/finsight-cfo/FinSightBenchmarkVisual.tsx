import styles from "./FinSightBenchmarkVisual.module.css";

export default function FinSightBenchmarkVisual() {
  return (
    <figure className={styles.wrap} aria-labelledby="finsight-integrity-title">
      <div id="finsight-integrity-title" className={styles.title}>
        Financial integrity before funding readiness
      </div>
      <div className={styles.pair}>
        <div className={styles.item}>
          <span className={styles.state}>Consistent financial records</span>
          <span className={styles.meta}>Score 74 · Ready for bank review</span>
        </div>
        <div className={`${styles.item} ${styles.restricted}`}>
          <span className={styles.state}>Balance sheet inconsistency</span>
          <span className={styles.meta}>Score 70 · Not ready</span>
        </div>
      </div>
      <figcaption className={styles.caption}>
        Illustrative scenario from the financial validation benchmark.
      </figcaption>
    </figure>
  );
}
