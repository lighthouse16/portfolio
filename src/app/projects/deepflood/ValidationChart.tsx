import { VALIDATION_SERIES } from "./validationData";
import styles from "@/app/projects/applynk/AppLynk.module.css";

const W = 960;
const H = 340;
const PAD = { top: 24, right: 24, bottom: 44, left: 60 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const Y_MAX = 3000;
const Y_TICKS = [0, 1000, 2000, 3000];
const X_TICKS = [
  { index: 0, label: "24 Apr" },
  { index: 28, label: "22 May" },
  { index: 49, label: "12 Jun" },
  { index: 77, label: "10 Jul" },
  { index: 106, label: "8 Aug" },
];

const xPos = (index: number) =>
  PAD.left + (index / (VALIDATION_SERIES.length - 1)) * PLOT_W;

const yPos = (value: number) =>
  PAD.top + PLOT_H - (Math.min(Y_MAX, Math.max(0, value)) / Y_MAX) * PLOT_H;

const buildPath = (key: "observed" | "predicted" | "persistence") =>
  VALIDATION_SERIES.map(
    (point, i) => `${i === 0 ? "M" : "L"}${xPos(i).toFixed(1)},${yPos(point[key]).toFixed(1)}`,
  ).join(" ");

export default function ValidationChart() {
  const observedPath = buildPath("observed");
  const predictedPath = buildPath("predicted");
  const persistencePath = buildPath("persistence");
  const peakIndex = VALIDATION_SERIES.findIndex((p) => p.date === "2025-06-12");
  const peak = VALIDATION_SERIES[peakIndex];
  const peakX = xPos(peakIndex);
  const obsPeakY = yPos(peak.observed);
  const predPeakY = yPos(peak.predicted);

  return (
    <figure className={styles.diagramFigure} aria-label="107-day validation hydrograph comparison">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px 20px",
          marginBottom: "10px",
          fontSize: "0.82rem",
          color: "var(--muted)",
          alignItems: "center",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "7px", color: "var(--ink)" }}>
          <span style={{ width: 16, height: 2, background: "var(--ink)", display: "inline-block" }} aria-hidden="true" />
          Observed streamflow
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "7px", color: "var(--ink)" }}>
          <span style={{ width: 16, height: 2, background: "var(--link-blue)", display: "inline-block" }} aria-hidden="true" />
          DeepFlood prediction
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
          <span
            style={{
              width: 16,
              height: 0,
              borderTop: "2px dashed #9aa0a6",
              display: "inline-block",
            }}
            aria-hidden="true"
          />
          Previous-day persistence
        </span>
      </div>

      <div
        className={styles.diagramViewport}
        role="region"
        aria-label="Validation streamflow comparison chart"
        tabIndex={0}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-labelledby="df-chart-title df-chart-desc"
          style={{ minWidth: "600px" }}
        >
          <title id="df-chart-title">
            DeepFlood 107-day chronological validation comparison (24 April–8 August 2025)
          </title>
          <desc id="df-chart-desc">
            Time-series comparison of observed streamflow, DeepFlood predictions, and previous-day
            persistence across 107 validation days in cubic metres per second. DeepFlood achieved
            RMSE 148.1 m³/s versus 312.8 m³/s for persistence (52.6% lower), while MAE was slightly
            higher at 130.8 versus 126.9 m³/s. On the largest validation peak (12 June 2025),
            observed flow reached 2,576 m³/s, DeepFlood predicted 2,801 m³/s, and persistence was
            642 m³/s.
          </desc>

          <g fontFamily="var(--font-google)">
            {/* Horizontal gridlines & Y labels */}
            {Y_TICKS.map((tick) => {
              const y = yPos(tick);
              return (
                <g key={tick}>
                  <line
                    x1={PAD.left}
                    x2={W - PAD.right}
                    y1={y}
                    y2={y}
                    stroke={tick === 0 ? "var(--ink)" : "var(--line)"}
                    strokeWidth={tick === 0 ? 1 : 0.8}
                    opacity={tick === 0 ? 0.35 : 0.85}
                  />
                  <text
                    x={PAD.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="12"
                    fill="var(--muted)"
                  >
                    {tick.toLocaleString("en-US")}
                  </text>
                </g>
              );
            })}

            {/* Y-axis unit */}
            <text
              x={PAD.left}
              y={PAD.top - 10}
              fontSize="11.5"
              fill="var(--muted)"
              fontWeight="500"
            >
              m³/s
            </text>

            {/* X-axis ticks & labels */}
            {X_TICKS.map(({ index, label }) => {
              const x = xPos(index);
              return (
                <g key={label}>
                  <line
                    x1={x}
                    x2={x}
                    y1={PAD.top + PLOT_H}
                    y2={PAD.top + PLOT_H + 5}
                    stroke="var(--line)"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={PAD.top + PLOT_H + 22}
                    textAnchor={index === 0 ? "start" : index === 106 ? "end" : "middle"}
                    fontSize="12"
                    fill="var(--muted)"
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {/* Series paths */}
            <path
              d={persistencePath}
              fill="none"
              stroke="#9aa0a6"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              strokeLinejoin="round"
            />
            <path
              d={observedPath}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d={predictedPath}
              fill="none"
              stroke="var(--link-blue)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />

            {/* Single peak annotation */}
            <line
              x1={peakX}
              x2={peakX}
              y1={predPeakY}
              y2={PAD.top + PLOT_H}
              stroke="var(--line)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle cx={peakX} cy={obsPeakY} r="4" fill="var(--ink)" />
            <circle cx={peakX} cy={predPeakY} r="4" fill="var(--link-blue)" />
            <text x={peakX + 12} y={predPeakY + 12} fontSize="12" fontWeight="600" fill="var(--ink)">
              12 Jun peak
            </text>
            <text x={peakX + 12} y={predPeakY + 28} fontSize="11.5" fill="var(--muted)">
              Obs 2,576 · Pred 2,801 · Pers 642 m³/s
            </text>
          </g>
        </svg>
      </div>

      <figcaption className={styles.diagramCaption}>
        <p>
          107 chronological validation days (24 Apr–8 Aug 2025). Previous-day persistence is seeded
          from the preceding day&apos;s observed flow before slicing the validation period.
        </p>
      </figcaption>
    </figure>
  );
}
