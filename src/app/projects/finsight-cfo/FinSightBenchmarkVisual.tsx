import styles from "./FinSightBenchmarkVisual.module.css";

const FAULT_ROWS = [
  { perturbation: "equity +100k", check: "Balance Sheet Identity", readiness: "not_ready", score: "70" },
  { perturbation: "long_term_debt +20M", check: "Total Debt Definition Confirmation", readiness: "not_ready", score: "59" },
  { perturbation: "inventory +100k", check: "Current Assets Reconciliation", readiness: "not_ready", score: "70" },
  { perturbation: "ppe_net +100k", check: "Total Assets Reconciliation", readiness: "not_ready", score: "70" },
  { perturbation: "net_change_cash +100k", check: "Cash Flow Reconciliation", readiness: "not_ready", score: "70" },
];

export default function FinSightBenchmarkVisual() {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>Accounting fault-injection checks</span>
        <span className={styles.baseline}>Baseline (scheduled principal HK$1M): bank_review_ready · score 74</span>
      </div>
      <div className={styles.tableScroll} role="region" aria-label="Accounting fault-injection checks" tabIndex={0}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Perturbation</th>
              <th scope="col">Integrity check failed</th>
              <th scope="col">Readiness</th>
              <th scope="col" className={styles.num}>Score</th>
            </tr>
          </thead>
          <tbody>
            {FAULT_ROWS.map((row) => (
              <tr key={row.perturbation}>
                <td className={styles.mono}>{row.perturbation}</td>
                <td>{row.check}</td>
                <td className={styles.mono}>{row.readiness}</td>
                <td className={`${styles.num} ${styles.mono}`}>{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.secondary}>
        Secondary team release QA: 664 backend tests passed (local mode); 662 passed, 2 skipped (database mode).{" "}
        <a
          href="https://github.com/lighthouse16/finsight-cfo/blob/main/docs/QA_RELEASE_REPORT.md"
          target="_blank"
          rel="noreferrer"
        >
          QA release report
        </a>{" "}
        ·{" "}
        <a
          href="https://github.com/lighthouse16/finsight-cfo/blob/main/docs/FINANCE_RULE_TRACEABILITY.md"
          target="_blank"
          rel="noreferrer"
        >
          Rule traceability
        </a>
      </p>
    </div>
  );
}
