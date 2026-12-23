import styles from "@/app/projects/applynk/AppLynk.module.css";

const FOCAL_FILL = "color-mix(in srgb, var(--link-blue) 5%, var(--white))";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1180 400"
      role="img"
      aria-labelledby="df-arch-title df-arch-desc"
    >
      <title id="df-arch-title">DeepFlood — offline training and inference workflow</title>
      <desc id="df-arch-desc">
        Shared temporal features built from same-day weather and prior observed streamflow feed both
        inference and the offline chronological 70/30 training split. Offline training fits scalers
        on training data only, trains the peak-weighted sequence model, and selects a checkpoint on
        validation, producing fitted scalers and a trained model consumed by inference. Observed
        day-T streamflow is a training and evaluation target only, never an inference input;
        previous-day persistence serves as an evaluation comparator for the precomputed dashboard.
      </desc>
      <defs>
        <marker id="df-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
        <marker id="df-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fontFamily="var(--font-mono)" fontSize="11" fontWeight="500" letterSpacing="0.08em" fill="var(--muted)">
          <text x="28" y="34">INFERENCE &amp; EVALUATION</text>
          <text x="28" y="216">OFFLINE TRAINING</text>
        </g>
        <line x1="28" x2="1152" y1="44" y2="44" stroke="var(--line)" strokeWidth="1" />
        <line x1="28" x2="900" y1="228" y2="228" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 4" />

        {/* Data-flow connectors */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2">
          <path d="M208 112H232" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M412 112H436" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M596 112H624" stroke="var(--link-blue)" markerEnd="url(#df-arrow-blue)" />
          <path d="M804 112H832" stroke="var(--link-blue)" markerEnd="url(#df-arrow-blue)" />
          <path d="M976 112H1000" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />

          {/* Shared temporal features -> Chronological split */}
          <path d="M324 156V248" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          {/* Offline training sequence */}
          <path d="M412 292H436" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M596 292H624" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />

          {/* Artifact dependencies */}
          <path d="M516 248V160" stroke="var(--link-blue)" strokeDasharray="4 4" markerEnd="url(#df-arrow-blue)" />
          <path d="M716 248V160" stroke="var(--link-blue)" strokeDasharray="4 4" markerEnd="url(#df-arrow-blue)" />

          {/* Evaluation targets */}
          <path d="M1076 248V160" stroke="var(--muted)" strokeDasharray="4 3" markerEnd="url(#df-arrow-gray)" />
        </g>

        <g fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--link-blue)">
          <text x="524" y="204">artifact</text>
          <text x="724" y="204">checkpoint</text>
        </g>
        <text x="1084" y="204" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--muted)">targets</text>

        {/* Inference row */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="28" y="68" width="180" height="88" rx="8" />
          <rect x="232" y="68" width="180" height="88" rx="8" />
          <rect x="436" y="68" width="160" height="88" rx="8" />
          <rect x="832" y="68" width="144" height="88" rx="8" />
          <rect x="1000" y="68" width="152" height="88" rx="8" />
        </g>
        <rect x="624" y="68" width="180" height="88" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />

        <g fill="var(--ink)" fontSize="15" fontWeight="600">
          <text x="44" y="96">Inputs</text>
          <text x="248" y="96">Temporal features</text>
          <text x="452" y="96">Fitted scalers</text>
          <text x="640" y="96">Sequence model</text>
          <text x="848" y="96">Estimate</text>
          <text x="1016" y="96">Evaluation</text>
        </g>
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5">
          <text x="44" y="120">Same-day weather</text>
          <text x="44" y="136">Prior flow (T−1)</text>
          <text x="248" y="120">7-day sequences</text>
          <text x="248" y="136">Shared train/infer</text>
          <text x="452" y="120">Saved transform</text>
          <text x="452" y="136">Applied to inputs</text>
          <text x="640" y="120" fill="var(--link-blue)">Conv1D → BiLSTM</text>
          <text x="640" y="136">Temporal attention</text>
          <text x="848" y="120">Day-T flow</text>
          <text x="848" y="136">m³/s estimate</text>
          <text x="1016" y="120">Static dashboard</text>
          <text x="1016" y="136">Precomputed data</text>
        </g>

        {/* Offline training row */}
        <g fill="var(--white)" stroke="var(--line)" strokeWidth="1">
          <rect x="232" y="248" width="180" height="88" rx="8" />
          <rect x="436" y="248" width="160" height="88" rx="8" />
          <rect x="624" y="248" width="180" height="88" rx="8" />
          <rect x="996" y="248" width="156" height="88" rx="8" strokeDasharray="4 3" />
        </g>

        <g fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="248" y="276">Chronological split</text>
          <text x="452" y="276">Fit scalers</text>
          <text x="640" y="276">Train &amp; select</text>
          <text x="1012" y="276">Evaluation targets</text>
        </g>
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5">
          <text x="248" y="300">70% train / 30% val</text>
          <text x="248" y="316">Time-ordered</text>
          <text x="452" y="300">Train split only</text>
          <text x="452" y="316">Prevents leakage</text>
          <text x="640" y="300">Peak-weighted MSE</text>
          <text x="640" y="316">Val checkpoint</text>
          <text x="1012" y="300">Observed day-T</text>
          <text x="1012" y="316">Persistence base</text>
        </g>

        {/* Legend */}
        <g fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--muted)">
          <line x1="28" x2="52" y1="372" y2="372" stroke="var(--muted)" strokeWidth="1.2" />
          <text x="60" y="376">data flow</text>
          <line x1="148" x2="172" y1="372" y2="372" stroke="var(--link-blue)" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="180" y="376">saved artifact consumed at inference</text>
          <line x1="444" x2="468" y1="372" y2="372" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="476" y="376">evaluation target / comparator</text>
        </g>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 360 644"
      role="img"
      aria-labelledby="df-arch-m-title df-arch-m-desc"
      style={{ minWidth: 0 }}
    >
      <title id="df-arch-m-title">DeepFlood — offline training and inference workflow, mobile</title>
      <desc id="df-arch-m-desc">
        Shared temporal features feed both offline chronological training (which fits scalers on
        training data only, trains with peak-weighted MSE, and selects a checkpoint on validation)
        and the inference pipeline (which consumes those fitted scalers and trained model).
        Observed day-T streamflow and persistence are used only for training and evaluation.
      </desc>
      <defs>
        <marker id="df-m-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
        <marker id="df-m-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <text x="180" y="24" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="500" letterSpacing="0.06em" fill="var(--muted)">
          INFERENCE &amp; EVALUATION
        </text>
        <g fill="none" strokeLinecap="round" strokeWidth="1.2">
          <path d="M180 96V120" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
          <path d="M180 180V204" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
          <path d="M180 264V288" stroke="var(--link-blue)" markerEnd="url(#df-m-arrow-blue)" />
          <path d="M180 348V372" stroke="var(--link-blue)" markerEnd="url(#df-m-arrow-blue)" />
          <path d="M180 432V456" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
        </g>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="20" y="36" width="320" height="60" rx="8" />
          <rect x="20" y="120" width="320" height="60" rx="8" />
          <rect x="20" y="204" width="320" height="60" rx="8" />
          <rect x="20" y="372" width="320" height="60" rx="8" />
          <rect x="20" y="456" width="320" height="60" rx="8" />
        </g>
        <rect x="20" y="288" width="320" height="60" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />

        <g textAnchor="middle" fill="var(--ink)" fontSize="14" fontWeight="600">
          <text x="180" y="60">Same-day weather + prior flow</text>
          <text x="180" y="144">Temporal features (7-day)</text>
          <text x="180" y="228">Fitted scalers</text>
          <text x="180" y="312">Trained sequence model</text>
          <text x="180" y="396">Streamflow estimate</text>
          <text x="180" y="480">Evaluation &amp; static dashboard</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
          <text x="180" y="80">Day-T weather · observed flow through T−1</text>
          <text x="180" y="164">Shared across train and inference</text>
          <text x="180" y="248">Fit on training split only</text>
          <text x="180" y="332" fill="var(--link-blue)">Conv1D → BiLSTM → Attention</text>
          <text x="180" y="416">Day-T prediction (m³/s)</text>
          <text x="180" y="500">vs observed day-T &amp; persistence</text>
        </g>

        <rect x="20" y="536" width="320" height="92" rx="8" fill="var(--white)" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 3" />
        <text x="180" y="558" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="500" letterSpacing="0.04em" fill="var(--ink)">
          OFFLINE TRAINING (ARTIFACTS)
        </text>
        <text x="180" y="578" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)">
          Features → 70/30 chronological split
        </text>
        <text x="180" y="594" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)">
          Train-only scalers → peak-weighted MSE
        </text>
        <text x="180" y="610" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)">
          Val checkpoint → saved model
        </text>
      </g>
    </svg>
  );
}

export default function DeepFloodArchitectureDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-label="DeepFlood ML pipeline architecture">
      <div className={styles.diagramViewport} role="region" aria-label="DeepFlood ML pipeline architecture">
        <DesktopDiagram />
        <MobileDiagram />
      </div>
    </figure>
  );
}
