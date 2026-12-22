import styles from "@/app/projects/applynk/AppLynk.module.css";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1180 416"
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
        <marker
          id="df-arrow-blue"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
        <marker
          id="df-arrow-gray"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
      </defs>

      <rect
        x=".75"
        y=".75"
        width="1178.5"
        height="414.5"
        rx="14"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      <g fontFamily="var(--font-google)">
        {/* Swimlane labels */}
        <g fontSize="13" fontWeight="500" fill="var(--muted)">
          <text x="28" y="34">Inference &amp; evaluation</text>
          <text x="28" y="220">Offline training</text>
        </g>
        <line x1="28" x2="1152" y1="44" y2="44" stroke="var(--line)" strokeWidth="1" />
        <line x1="28" x2="900" y1="230" y2="230" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 4" />

        {/* Data-flow connectors (solid) */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
          <path d="M208 112H234" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M414 112H440" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M600 112H626" stroke="var(--link-blue)" markerEnd="url(#df-arrow-blue)" />
          <path d="M806 112H832" stroke="var(--link-blue)" markerEnd="url(#df-arrow-blue)" />
          <path d="M976 112H1002" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />

          {/* Shared temporal features -> Chronological split (data flow DOWN) */}
          <path d="M324 156V250" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          {/* Offline training sequence */}
          <path d="M414 294H440" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M600 294H626" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />

          {/* Artifact dependencies (dashed blue UP: offline training -> inference) */}
          <path
            d="M520 250V162"
            stroke="var(--link-blue)"
            strokeDasharray="5 4"
            markerEnd="url(#df-arrow-blue)"
          />
          <path
            d="M716 250V162"
            stroke="var(--link-blue)"
            strokeDasharray="5 4"
            markerEnd="url(#df-arrow-blue)"
          />

          {/* Evaluation targets / persistence -> Evaluation (dashed gray UP) */}
          <path
            d="M1077 250V162"
            stroke="var(--muted)"
            strokeDasharray="4 3"
            markerEnd="url(#df-arrow-gray)"
          />
        </g>

        {/* Artifact & comparator labels */}
        <g fontSize="11" fill="var(--link-blue)" fontWeight="500">
          <text x="528" y="206">artifact</text>
          <text x="724" y="206">checkpoint</text>
        </g>
        <text x="1085" y="206" fontSize="11" fill="var(--muted)">
          targets only
        </text>

        {/* Inference row nodes */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4">
          <rect x="28" y="68" width="180" height="88" rx="8" />
          <rect x="234" y="68" width="180" height="88" rx="8" />
          <rect x="440" y="68" width="160" height="88" rx="8" />
          <rect x="832" y="68" width="144" height="88" rx="8" />
          <rect x="1002" y="68" width="150" height="88" rx="8" />
        </g>
        <rect
          x="626"
          y="68"
          width="180"
          height="88"
          rx="8"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.8"
        />

        <g fill="var(--ink)" fontSize="15" fontWeight="600">
          <text x="42" y="96">Inputs</text>
          <text x="248" y="96">Temporal features</text>
          <text x="454" y="96">Fitted scalers</text>
          <text x="640" y="96">Sequence model</text>
          <text x="846" y="96">Estimate</text>
          <text x="1016" y="96">Evaluation</text>
        </g>
        <g fill="var(--muted)" fontSize="12.2">
          <text x="42" y="118">Same-day weather</text>
          <text x="42" y="136">Prior streamflow (T−1)</text>
          <text x="248" y="118">7-day sequences</text>
          <text x="248" y="136">Shared train/infer</text>
          <text x="454" y="118">Saved transform</text>
          <text x="454" y="136">Applied to features</text>
          <text x="640" y="118">Conv1D → BiLSTM</text>
          <text x="640" y="136">Temporal attention</text>
          <text x="846" y="118">Day-T streamflow</text>
          <text x="846" y="136">m³/s prediction</text>
          <text x="1016" y="118">Static dashboard</text>
          <text x="1016" y="136">Precomputed data</text>
        </g>

        {/* Offline training row nodes */}
        <g fill="var(--white)" stroke="var(--line)" strokeWidth="1.3">
          <rect x="234" y="250" width="180" height="88" rx="8" />
          <rect x="440" y="250" width="160" height="88" rx="8" />
          <rect x="626" y="250" width="180" height="88" rx="8" />
          <rect x="996" y="250" width="156" height="88" rx="8" strokeDasharray="4 3" />
        </g>

        <g fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="248" y="278">Chronological split</text>
          <text x="454" y="278">Fit scalers</text>
          <text x="640" y="278">Train &amp; select</text>
          <text x="1010" y="278">Evaluation targets</text>
        </g>
        <g fill="var(--muted)" fontSize="12.2">
          <text x="248" y="300">70% train / 30% val</text>
          <text x="248" y="318">Time-ordered windows</text>
          <text x="454" y="300">Training split only</text>
          <text x="454" y="318">Prevents leakage</text>
          <text x="640" y="300">Peak-weighted MSE</text>
          <text x="640" y="318">Validation checkpoint</text>
          <text x="1010" y="300">Observed day-T flow</text>
          <text x="1010" y="318">Persistence baseline</text>
        </g>

        {/* Minimal legend */}
        <g fontSize="11.5" fill="var(--muted)">
          <line x1="28" x2="54" y1="382" y2="382" stroke="var(--muted)" strokeWidth="1.6" />
          <text x="62" y="386">Data flow</text>
          <line x1="146" x2="172" y1="382" y2="382" stroke="var(--link-blue)" strokeWidth="1.6" strokeDasharray="5 4" />
          <text x="180" y="386">Saved artifact consumed at inference</text>
          <line x1="426" x2="452" y1="382" y2="382" stroke="var(--muted)" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="460" y="386">Evaluation target / comparator</text>
        </g>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 360 660"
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
        <marker
          id="df-m-arrow-blue"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
        <marker
          id="df-m-arrow-gray"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
      </defs>

      <rect
        x=".6"
        y=".6"
        width="358.8"
        height="658.8"
        rx="12"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      <g fontFamily="var(--font-google)">
        <text x="180" y="26" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="var(--muted)">
          Inference &amp; evaluation
        </text>
        <g fill="none" strokeLinecap="round" strokeWidth="1.5">
          <path d="M180 96V122" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
          <path d="M180 180V206" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
          <path d="M180 264V290" stroke="var(--link-blue)" markerEnd="url(#df-m-arrow-blue)" />
          <path d="M180 352V378" stroke="var(--link-blue)" markerEnd="url(#df-m-arrow-blue)" />
          <path d="M180 436V462" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
        </g>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2">
          <rect x="20" y="38" width="320" height="58" rx="7" />
          <rect x="20" y="122" width="320" height="58" rx="7" />
          <rect x="20" y="206" width="320" height="58" rx="7" />
          <rect x="20" y="378" width="320" height="58" rx="7" />
          <rect x="20" y="462" width="320" height="58" rx="7" />
        </g>
        <rect
          x="20"
          y="290"
          width="320"
          height="62"
          rx="7"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.7"
        />

        <g textAnchor="middle" fill="var(--ink)" fontSize="14" fontWeight="600">
          <text x="180" y="63">Same-day weather + prior flow</text>
          <text x="180" y="147">Temporal features (7-day)</text>
          <text x="180" y="231">Fitted scalers</text>
          <text x="180" y="316">Trained sequence model</text>
          <text x="180" y="403">Streamflow estimate</text>
          <text x="180" y="487">Evaluation &amp; static dashboard</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontSize="11.5">
          <text x="180" y="81">Day-T weather · observed flow through T−1</text>
          <text x="180" y="165">Shared across training and inference</text>
          <text x="180" y="249">Artifact fit on training split only</text>
          <text x="180" y="335">Conv1D → BiLSTM → Temporal attention</text>
          <text x="180" y="421">Day-T streamflow prediction (m³/s)</text>
          <text x="180" y="505">vs observed day-T &amp; persistence baseline</text>
        </g>

        <rect
          x="20"
          y="540"
          width="320"
          height="100"
          rx="7"
          fill="var(--white)"
          stroke="var(--line)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text x="180" y="562" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink)">
          Offline training (produces artifacts)
        </text>
        <text x="180" y="582" textAnchor="middle" fontSize="11.2" fill="var(--muted)">
          Shared features → 70/30 chronological split
        </text>
        <text x="180" y="599" textAnchor="middle" fontSize="11.2" fill="var(--muted)">
          Fit scalers (train only) → peak-weighted training
        </text>
        <text x="180" y="616" textAnchor="middle" fontSize="11.2" fill="var(--muted)">
          Checkpoint selection on validation → saved model
        </text>
      </g>
    </svg>
  );
}

export default function DeepFloodArchitectureDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-label="DeepFlood ML pipeline architecture">
      <div
        className={styles.diagramViewport}
        role="region"
        aria-label="DeepFlood ML pipeline architecture"
      >
        <DesktopDiagram />
        <MobileDiagram />
      </div>
    </figure>
  );
}
