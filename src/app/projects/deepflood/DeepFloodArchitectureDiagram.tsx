import styles from "@/app/projects/applynk/AppLynk.module.css";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1180 390"
      role="img"
      aria-labelledby="df-arch-title df-arch-desc"
    >
      <title id="df-arch-title">DeepFlood — time-series ML inference and training workflow</title>
      <desc id="df-arch-desc">
        Inference flow: same-day weather and prior observed streamflow feed the 7-day temporal
        feature pipeline, pass through the saved feature scaler into the Conv1D, BiLSTM, and
        temporal attention model, producing a streamflow estimate evaluated alongside previous-day
        persistence for the static precomputed dashboard. A separate training-only branch shows the
        chronological 70/30 split, training-only scaler fitting, and peak-weighted MSE training.
        Observed day-T streamflow is a training and evaluation target only, never an inference input.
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
        height="388.5"
        rx="14"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      <g fontFamily="var(--font-google)">
        {/* Section labels */}
        <g fontSize="13.5" fontWeight="500" fill="var(--muted)">
          <text x="28" y="36">Inference &amp; evaluation pipeline</text>
          <text x="28" y="232">Training-only branch (offline)</text>
        </g>
        <line x1="28" x2="1152" y1="48" y2="48" stroke="var(--line)" strokeWidth="1" />
        <line
          x1="28"
          x2="902"
          y1="244"
          y2="244"
          stroke="var(--line)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Main inference connectors */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
          <path d="M208 118H236" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M416 118H444" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />
          <path d="M604 118H632" stroke="var(--link-blue)" markerEnd="url(#df-arrow-blue)" />
          <path d="M812 118H840" stroke="var(--link-blue)" markerEnd="url(#df-arrow-blue)" />
          <path d="M980 118H1008" stroke="var(--muted)" markerEnd="url(#df-arrow-gray)" />

          {/* Training-only dashed connectors */}
          <path
            d="M326 266V170"
            stroke="var(--muted)"
            strokeDasharray="4 3"
            markerEnd="url(#df-arrow-gray)"
          />
          <path
            d="M524 266V170"
            stroke="var(--muted)"
            strokeDasharray="4 3"
            markerEnd="url(#df-arrow-gray)"
          />
          <path
            d="M722 266V170"
            stroke="var(--muted)"
            strokeDasharray="4 3"
            markerEnd="url(#df-arrow-gray)"
          />
          {/* Target & persistence comparator into evaluation */}
          <path
            d="M1080 266V170"
            stroke="var(--muted)"
            strokeDasharray="4 3"
            markerEnd="url(#df-arrow-gray)"
          />
        </g>

        {/* Main row nodes */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4">
          <rect x="28" y="72" width="180" height="92" rx="8" />
          <rect x="236" y="72" width="180" height="92" rx="8" />
          <rect x="444" y="72" width="160" height="92" rx="8" />
          <rect x="840" y="72" width="140" height="92" rx="8" />
          <rect x="1008" y="72" width="144" height="92" rx="8" />
        </g>
        {/* Core model highlighted */}
        <rect
          x="632"
          y="72"
          width="180"
          height="92"
          rx="8"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.8"
        />

        <g fill="var(--ink)" fontSize="15.5" fontWeight="600">
          <text x="42" y="101">Inputs</text>
          <text x="250" y="101">Temporal features</text>
          <text x="458" y="101">Saved scaler</text>
          <text x="646" y="101">Sequence model</text>
          <text x="854" y="101">Estimate</text>
          <text x="1022" y="101">Evaluation</text>
        </g>
        <g fill="var(--muted)" fontSize="12.5">
          <text x="42" y="124">Same-day weather</text>
          <text x="42" y="142">Prior streamflow (T−1)</text>
          <text x="250" y="124">7-day sequences</text>
          <text x="250" y="142">Lags · rain · seasonality</text>
          <text x="458" y="124">Training-fit transform</text>
          <text x="458" y="142">Shared train/infer</text>
          <text x="646" y="124">Conv1D → BiLSTM</text>
          <text x="646" y="142">Temporal attention</text>
          <text x="854" y="124">Day-T streamflow</text>
          <text x="854" y="142">Clipped ≥ 0 m³/s</text>
          <text x="1022" y="124">Static dashboard</text>
          <text x="1022" y="142">Precomputed data</text>
        </g>

        {/* Training-only row nodes */}
        <g fill="var(--white)" stroke="var(--line)" strokeWidth="1.3" strokeDasharray="4 3">
          <rect x="236" y="266" width="180" height="86" rx="8" />
          <rect x="444" y="266" width="160" height="86" rx="8" />
          <rect x="632" y="266" width="180" height="86" rx="8" />
          <rect x="988" y="266" width="164" height="86" rx="8" />
        </g>
        <g fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="250" y="294">Chronological split</text>
          <text x="458" y="294">Fit scaler</text>
          <text x="646" y="294">Peak-weighted loss</text>
          <text x="1002" y="294">Evaluation targets</text>
        </g>
        <g fill="var(--muted)" fontSize="12.5">
          <text x="250" y="316">70% train / 30% val</text>
          <text x="250" y="334">No shuffling across time</text>
          <text x="458" y="316">Training set only</text>
          <text x="458" y="334">Prevents leakage</text>
          <text x="646" y="316">Day-T target only</text>
          <text x="646" y="334">Emphasizes large flows</text>
          <text x="1002" y="316">Observed day-T flow</text>
          <text x="1002" y="334">Persistence baseline</text>
        </g>

        {/* Subtle label on target connector */}
        <text x="1070" y="220" textAnchor="end" fontSize="11.5" fill="var(--muted)">
          Comparator only
        </text>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 380 650"
      role="img"
      aria-labelledby="df-arch-m-title df-arch-m-desc"
    >
      <title id="df-arch-m-title">DeepFlood — time-series ML workflow, mobile</title>
      <desc id="df-arch-m-desc">
        Inference flow from same-day weather and prior streamflow through 7-day temporal features,
        saved scaler, Conv1D/BiLSTM/attention model, streamflow estimate, and static evaluation
        dashboard. Observed day-T streamflow and persistence serve as training and evaluation
        comparators only.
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
        width="378.8"
        height="648.8"
        rx="12"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeWidth="1.5">
          <path d="M190 88V116" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
          <path d="M190 182V210" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
          <path d="M190 276V304" stroke="var(--link-blue)" markerEnd="url(#df-m-arrow-blue)" />
          <path d="M190 374V402" stroke="var(--link-blue)" markerEnd="url(#df-m-arrow-blue)" />
          <path d="M190 468V496" stroke="var(--muted)" markerEnd="url(#df-m-arrow-gray)" />
        </g>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2">
          <rect x="24" y="22" width="332" height="66" rx="7" />
          <rect x="24" y="116" width="332" height="66" rx="7" />
          <rect x="24" y="210" width="332" height="66" rx="7" />
          <rect x="24" y="402" width="332" height="66" rx="7" />
          <rect x="24" y="496" width="332" height="66" rx="7" />
        </g>
        <rect
          x="24"
          y="304"
          width="332"
          height="70"
          rx="7"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.7"
        />

        <g textAnchor="middle" fill="var(--ink)" fontSize="15" fontWeight="600">
          <text x="190" y="50">Same-day weather + prior flow</text>
          <text x="190" y="144">Temporal feature pipeline</text>
          <text x="190" y="238">Saved feature scaler</text>
          <text x="190" y="333">Conv1D → BiLSTM → Attention</text>
          <text x="190" y="430">Streamflow estimate</text>
          <text x="190" y="524">Evaluation &amp; static dashboard</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontSize="12">
          <text x="190" y="70">Day-T weather · observed flow through T−1</text>
          <text x="190" y="164">7-day sequences · lags · rainfall · seasonality</text>
          <text x="190" y="258">Fit on training period only</text>
          <text x="190" y="354">Trained offline with peak-weighted MSE</text>
          <text x="190" y="450">Day-T flow estimate (clipped ≥ 0 m³/s)</text>
          <text x="190" y="544">Precomputed CSV/JSON vs persistence baseline</text>
        </g>

        <rect
          x="24"
          y="580"
          width="332"
          height="50"
          rx="7"
          fill="var(--white)"
          stroke="var(--line)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text x="190" y="601" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink)">
          Training &amp; evaluation only
        </text>
        <text x="190" y="618" textAnchor="middle" fontSize="11.5" fill="var(--muted)">
          70/30 chronological split · observed day-T target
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
        tabIndex={0}
      >
        <DesktopDiagram />
        <MobileDiagram />
      </div>
      <figcaption className={styles.diagramCaption}>
        <p>
          Observed day-T streamflow is used only for training and evaluation, never as an inference
          input. The published dashboard visualizes precomputed results rather than live model
          inference.
        </p>
      </figcaption>
    </figure>
  );
}
