import styles from "@/app/projects/applynk/AppLynk.module.css";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1140 330"
      role="img"
      aria-labelledby="aimmi-mig-title aimmi-mig-desc"
    >
      <title id="aimmi-mig-title">AI-mmi — production hosting migration workflow</title>
      <desc id="aimmi-mig-desc">
        Linear migration workflow from source hosting through isolated compatibility rehearsal,
        destination hosting, and post-cutover validation to the accepted release. If validation
        fails, a conditional rollback path returns traffic to the recoverable prior state.
      </desc>
      <defs>
        <marker
          id="aimmi-arrow-gray"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
        <marker
          id="aimmi-arrow-blue"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <rect
        x=".75"
        y=".75"
        width="1138.5"
        height="328.5"
        rx="14"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      <g fontFamily="var(--font-google)">
        {/* Migration boundary label */}
        <line
          x1="248"
          x2="248"
          y1="26"
          y2="178"
          stroke="var(--line)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <text x="258" y="38" fontSize="11.5" fontWeight="500" fill="var(--muted)">
          Migration boundary
        </text>

        {/* Main forward arrows */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <path d="M214 114H270" stroke="var(--muted)" markerEnd="url(#aimmi-arrow-gray)" />
          <path d="M460 114H494" stroke="var(--muted)" markerEnd="url(#aimmi-arrow-gray)" />
          <path d="M684 114H718" stroke="var(--link-blue)" markerEnd="url(#aimmi-arrow-blue)" />
          <path d="M908 114H942" stroke="var(--link-blue)" markerEnd="url(#aimmi-arrow-blue)" />
          {/* Conditional rollback path */}
          <path
            d="M813 160V248H121V162"
            stroke="var(--muted)"
            strokeDasharray="5 4"
            markerEnd="url(#aimmi-arrow-gray)"
          />
        </g>

        {/* Nodes */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4">
          <rect x="28" y="68" width="186" height="92" rx="8" />
          <rect x="270" y="68" width="190" height="92" rx="8" />
          <rect x="494" y="68" width="190" height="92" rx="8" />
          <rect x="942" y="68" width="170" height="92" rx="8" />
        </g>
        {/* Validation gate highlighted */}
        <rect
          x="718"
          y="68"
          width="190"
          height="92"
          rx="8"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.8"
        />

        <g fill="var(--ink)" fontSize="15.5" fontWeight="600">
          <text x="42" y="99">Source hosting</text>
          <text x="284" y="99">Isolated rehearsal</text>
          <text x="508" y="99">Destination hosting</text>
          <text x="732" y="99">Post-cutover checks</text>
          <text x="956" y="99">Accepted release</text>
        </g>
        <g fill="var(--muted)" fontSize="12.5">
          <text x="42" y="122">Cloudways runtime</text>
          <text x="42" y="140">Recoverable prior state</text>
          <text x="284" y="122">Dual-engine compatibility</text>
          <text x="284" y="140">Schema &amp; behavior parity</text>
          <text x="508" y="122">Bluehost shared host</text>
          <text x="508" y="140">Staged cutover swap</text>
          <text x="732" y="122">Validation gate</text>
          <text x="732" y="140">HTTP &amp; core flows</text>
          <text x="956" y="122">Cutover complete</text>
          <text x="956" y="140">Prior state preserved</text>
        </g>

        {/* Rollback label */}
        <rect x="318" y="232" width="298" height="32" rx="6" fill="var(--white)" stroke="var(--line)" strokeWidth="1" />
        <text x="467" y="252" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="var(--muted)">
          If validation fails → rollback to prior state
        </text>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 360 510"
      role="img"
      aria-labelledby="aimmi-mig-m-title aimmi-mig-m-desc"
      style={{ minWidth: 0 }}
    >
      <title id="aimmi-mig-m-title">AI-mmi — production hosting migration workflow, mobile</title>
      <desc id="aimmi-mig-m-desc">
        Source hosting moves through isolated compatibility rehearsal, destination hosting, and
        post-cutover validation to the accepted release. Failed validation triggers a conditional
        rollback to the recoverable prior state.
      </desc>
      <defs>
        <marker
          id="aimmi-m-arrow-gray"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
        <marker
          id="aimmi-m-arrow-blue"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <rect
        x=".6"
        y=".6"
        width="358.8"
        height="508.8"
        rx="12"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeWidth="1.5">
          <path d="M180 82V108" stroke="var(--muted)" markerEnd="url(#aimmi-m-arrow-gray)" />
          <path d="M180 168V194" stroke="var(--muted)" markerEnd="url(#aimmi-m-arrow-gray)" />
          <path d="M180 254V280" stroke="var(--link-blue)" markerEnd="url(#aimmi-m-arrow-blue)" />
          <path d="M180 344V370" stroke="var(--link-blue)" markerEnd="url(#aimmi-m-arrow-blue)" />
          {/* Rollback hint */}
          <path
            d="M326 312H344V52H328"
            stroke="var(--muted)"
            strokeDasharray="4 3"
            markerEnd="url(#aimmi-m-arrow-gray)"
          />
        </g>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2">
          <rect x="34" y="22" width="292" height="60" rx="7" />
          <rect x="34" y="108" width="292" height="60" rx="7" />
          <rect x="34" y="194" width="292" height="60" rx="7" />
          <rect x="34" y="370" width="292" height="60" rx="7" />
        </g>
        <rect
          x="34"
          y="280"
          width="292"
          height="64"
          rx="7"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.7"
        />

        <g textAnchor="middle" fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="180" y="48">Source hosting</text>
          <text x="180" y="134">Isolated rehearsal</text>
          <text x="180" y="220">Destination hosting</text>
          <text x="180" y="307">Post-cutover checks</text>
          <text x="180" y="396">Accepted release</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontSize="11.8">
          <text x="180" y="67">Cloudways · recoverable prior state</text>
          <text x="180" y="153">Dual-engine compatibility &amp; parity</text>
          <text x="180" y="239">Bluehost · staged cutover swap</text>
          <text x="180" y="327">Validation gate · HTTP &amp; core flows</text>
          <text x="180" y="415">Cutover complete</text>
        </g>

        <rect
          x="34"
          y="448"
          width="292"
          height="40"
          rx="7"
          fill="var(--white)"
          stroke="var(--line)"
          strokeWidth="1.1"
          strokeDasharray="4 3"
        />
        <text x="180" y="472" textAnchor="middle" fontSize="11.5" fill="var(--muted)">
          Validation failed → rollback to prior state
        </text>
      </g>
    </svg>
  );
}

export default function AiMmiMigrationDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-label="AI-mmi migration workflow">
      <div
        className={styles.diagramViewport}
        role="region"
        aria-label="AI-mmi migration workflow"
      >
        <DesktopDiagram />
        <MobileDiagram />
      </div>
      <figcaption className={styles.diagramCaption}>
        <p>
          Historical production hosting migration showing the validation gate and conditional
          rollback path. Later voice AI and release-stack modernization are tracked separately on
          staging.
        </p>
      </figcaption>
    </figure>
  );
}
