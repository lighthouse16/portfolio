import { VALIDATION_SERIES } from "./validationData";
import styles from "@/app/projects/applynk/AppLynk.module.css";

const peakIndex = VALIDATION_SERIES.findIndex((p) => p.date === "2025-06-12");
const peak = VALIDATION_SERIES[peakIndex];

function buildPath(
  key: "observed" | "predicted" | "persistence",
  xFn: (i: number) => number,
  yFn: (v: number) => number,
) {
  return VALIDATION_SERIES.map(
    (point, i) => `${i === 0 ? "M" : "L"}${xFn(i).toFixed(1)},${yFn(point[key]).toFixed(1)}`,
  ).join(" ");
}

function DesktopChart() {
  const W = 960;
  const H = 320;
  const PAD = { top: 24, right: 24, bottom: 40, left: 56 };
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

  const xPos = (i: number) => PAD.left + (i / (VALIDATION_SERIES.length - 1)) * PLOT_W;
  const yPos = (v: number) => PAD.top + PLOT_H - (Math.min(Y_MAX, Math.max(0, v)) / Y_MAX) * PLOT_H;

  const peakX = xPos(peakIndex);
  const obsPeakY = yPos(peak.observed);
  const predPeakY = yPos(peak.predicted);

  return (
    <svg
      className={styles.diagramDesktop}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-labelledby="df-chart-title df-chart-desc"
      style={{ minWidth: 0 }}
    >
      <title id="df-chart-title">
        DeepFlood 107-day chronological validation comparison (24 April–8 August 2025)
      </title>
      <desc id="df-chart-desc">
        Time-series comparison of observed streamflow, DeepFlood predictions, and previous-day
        persistence across 107 validation days in cubic metres per second. DeepFlood achieved RMSE
        148.1 m³/s versus 312.8 m³/s for persistence (52.6% lower), while MAE was slightly higher at
        130.8 versus 126.9 m³/s. On 12 June 2025, observed flow reached 2,576 m³/s, DeepFlood
        predicted 2,801 m³/s, and persistence was 642 m³/s.
      </desc>
      <g fontFamily="var(--font-google)">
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
              <text x={PAD.left - 10} y={y + 4} textAnchor="end" fontSize="12" fill="var(--muted)">
                {tick.toLocaleString("en-US")}
              </text>
            </g>
          );
        })}
        <text x={PAD.left} y={PAD.top - 10} fontSize="11.5" fill="var(--muted)" fontWeight="500">
          m³/s
        </text>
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
        <path
          d={buildPath("persistence", xPos, yPos)}
          fill="none"
          stroke="#9aa0a6"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          strokeLinejoin="round"
        />
        <path
          d={buildPath("observed", xPos, yPos)}
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d={buildPath("predicted", xPos, yPos)}
          fill="none"
          stroke="var(--link-blue)"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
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
  );
}

function MobileChart() {
  const W = 360;
  const H = 220;
  const PAD = { top: 22, right: 12, bottom: 28, left: 42 };
  const PLOT_W = W - PAD.left - PAD.right;
  const PLOT_H = H - PAD.top - PAD.bottom;
  const Y_MAX = 3000;
  const Y_TICKS = [0, 1500, 3000];
  const X_TICKS = [
    { index: 0, label: "24 Apr" },
    { index: 49, label: "12 Jun" },
    { index: 106, label: "8 Aug" },
  ];

  const xPos = (i: number) => PAD.left + (i / (VALIDATION_SERIES.length - 1)) * PLOT_W;
  const yPos = (v: number) => PAD.top + PLOT_H - (Math.min(Y_MAX, Math.max(0, v)) / Y_MAX) * PLOT_H;
  const peakX = xPos(peakIndex);
  const obsPeakY = yPos(peak.observed);
  const predPeakY = yPos(peak.predicted);

  return (
    <div className={styles.diagramMobile}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="df-chart-m-title df-chart-m-desc"
        style={{ display: "block", width: "100%", height: "auto", minWidth: 0 }}
      >
        <title id="df-chart-m-title">
          DeepFlood 107-day chronological validation comparison, mobile
        </title>
        <desc id="df-chart-m-desc">
          Observed streamflow, DeepFlood predictions, and previous-day persistence across 107
          validation days from 24 April to 8 August 2025. Peak on 12 June: observed 2,576 m³/s,
          predicted 2,801 m³/s, persistence 642 m³/s.
        </desc>
        <g fontFamily="var(--font-google)">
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
                <text x={PAD.left - 7} y={y + 3.5} textAnchor="end" fontSize="11" fill="var(--muted)">
                  {tick.toLocaleString("en-US")}
                </text>
              </g>
            );
          })}
          <text x={PAD.left} y={PAD.top - 8} fontSize="10.5" fill="var(--muted)" fontWeight="500">
            m³/s
          </text>
          {X_TICKS.map(({ index, label }) => {
            const x = xPos(index);
            return (
              <text
                key={label}
                x={x}
                y={PAD.top + PLOT_H + 18}
                textAnchor={index === 0 ? "start" : index === 106 ? "end" : "middle"}
                fontSize="11"
                fill="var(--muted)"
              >
                {label}
              </text>
            );
          })}
          <path
            d={buildPath("persistence", xPos, yPos)}
            fill="none"
            stroke="#9aa0a6"
            strokeWidth="1.2"
            strokeDasharray="3.5 3"
            strokeLinejoin="round"
          />
          <path
            d={buildPath("observed", xPos, yPos)}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d={buildPath("predicted", xPos, yPos)}
            fill="none"
            stroke="var(--link-blue)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx={peakX} cy={obsPeakY} r="3" fill="var(--ink)" />
          <circle cx={peakX} cy={predPeakY} r="3" fill="var(--link-blue)" />
        </g>
      </svg>
      <p
        style={{
          margin: 0,
          padding: "8px 12px 10px",
          borderTop: "1px solid var(--line)",
          fontSize: "0.78rem",
          color: "var(--muted)",
          lineHeight: 1.4,
        }}
      >
        <strong style={{ color: "var(--ink)", fontWeight: 500 }}>12 Jun peak:</strong> Obs 2,576 ·
        Pred 2,801 · Pers 642 m³/s
      </p>
    </div>
  );
}

export default function ValidationChart() {
  return (
    <figure className={styles.diagramFigure} aria-label="107-day validation hydrograph comparison">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px 18px",
          marginBottom: "10px",
          fontSize: "0.82rem",
          color: "var(--muted)",
          alignItems: "center",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "7px", color: "var(--ink)" }}>
          <span
            style={{ width: 16, height: 2, background: "var(--ink)", display: "inline-block" }}
            aria-hidden="true"
          />
          Observed streamflow
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "7px", color: "var(--ink)" }}>
          <span
            style={{ width: 16, height: 2, background: "var(--link-blue)", display: "inline-block" }}
            aria-hidden="true"
          />
          DeepFlood prediction
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
          <span
            style={{ width: 16, height: 0, borderTop: "2px dashed #9aa0a6", display: "inline-block" }}
            aria-hidden="true"
          />
          Previous-day persistence
        </span>
      </div>

      <div
        className={styles.diagramViewport}
        role="region"
        aria-label="Validation streamflow comparison chart"
      >
        <DesktopChart />
        <MobileChart />
      </div>

      <figcaption className={styles.diagramCaption}>
        <p>107 chronological validation days (24 Apr–8 Aug 2025).</p>
      </figcaption>
    </figure>
  );
}
