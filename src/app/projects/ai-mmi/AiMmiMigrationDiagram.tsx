import styles from "@/app/projects/applynk/AppLynk.module.css";

const FOCAL_FILL = "color-mix(in srgb, var(--link-blue) 5%, var(--white))";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1120 312"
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
        <marker id="aimmi-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
        <marker id="aimmi-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        {/* Migration boundary */}
        <line x1="244" x2="244" y1="24" y2="176" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 4" />
        <text
          x="256"
          y="36"
          fontFamily="var(--font-mono)"
          fontSize="10.5"
          fontWeight="500"
          letterSpacing="0.06em"
          fill="var(--muted)"
        >
          MIGRATION BOUNDARY
        </text>

        {/* Forward connectors */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2">
          <path d="M216 112H268" stroke="var(--muted)" markerEnd="url(#aimmi-arrow-gray)" />
          <path d="M456 112H488" stroke="var(--muted)" markerEnd="url(#aimmi-arrow-gray)" />
          <path d="M676 112H708" stroke="var(--link-blue)" markerEnd="url(#aimmi-arrow-blue)" />
          <path d="M896 112H928" stroke="var(--link-blue)" markerEnd="url(#aimmi-arrow-blue)" />
          {/* Conditional rollback path */}
          <path d="M802 156V240H124V158" stroke="var(--muted)" strokeDasharray="4 4" markerEnd="url(#aimmi-arrow-gray)" />
        </g>

        {/* Neutral nodes (1px hairline, 8px radius, 4px grid) */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="32" y="68" width="184" height="88" rx="8" />
          <rect x="268" y="68" width="188" height="88" rx="8" />
          <rect x="488" y="68" width="188" height="88" rx="8" />
          <rect x="928" y="68" width="160" height="88" rx="8" />
        </g>
        {/* Focal node: validation gate */}
        <rect x="708" y="68" width="188" height="88" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />

        <g fill="var(--ink)" fontSize="15" fontWeight="600">
          <text x="48" y="100">Source hosting</text>
          <text x="284" y="100">Isolated rehearsal</text>
          <text x="504" y="100">Destination hosting</text>
          <text x="724" y="100">Post-cutover checks</text>
          <text x="944" y="100">Accepted release</text>
        </g>
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">
          <text x="48" y="124">Cloudways runtime</text>
          <text x="48" y="140">Recoverable state</text>
          <text x="284" y="124">Dual-engine checks</text>
          <text x="284" y="140">Schema &amp; workflows</text>
          <text x="504" y="124">Bluehost host</text>
          <text x="504" y="140">Staged cutover swap</text>
          <text x="724" y="124" fill="var(--link-blue)">Validation gate</text>
          <text x="724" y="140">HTTP &amp; core flows</text>
          <text x="944" y="124">Cutover complete</text>
          <text x="944" y="140">Prior state kept</text>
        </g>

        {/* Rollback callout */}
        <rect x="308" y="224" width="316" height="32" rx="6" fill="var(--white)" stroke="var(--line)" strokeWidth="1" />
        <text x="466" y="244" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)">
          if validation fails → rollback to prior state
        </text>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 360 496"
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
        <marker id="aimmi-m-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
        <marker id="aimmi-m-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeWidth="1.2">
          <path d="M180 84V108" stroke="var(--muted)" markerEnd="url(#aimmi-m-arrow-gray)" />
          <path d="M180 168V192" stroke="var(--muted)" markerEnd="url(#aimmi-m-arrow-gray)" />
          <path d="M180 252V276" stroke="var(--link-blue)" markerEnd="url(#aimmi-m-arrow-blue)" />
          <path d="M180 336V360" stroke="var(--link-blue)" markerEnd="url(#aimmi-m-arrow-blue)" />
          <path d="M324 306H340V54H326" stroke="var(--muted)" strokeDasharray="4 3" markerEnd="url(#aimmi-m-arrow-gray)" />
        </g>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="28" y="24" width="296" height="60" rx="8" />
          <rect x="28" y="108" width="296" height="60" rx="8" />
          <rect x="28" y="192" width="296" height="60" rx="8" />
          <rect x="28" y="360" width="296" height="60" rx="8" />
        </g>
        <rect x="28" y="276" width="296" height="60" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />

        <g textAnchor="middle" fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="176" y="48">Source hosting</text>
          <text x="176" y="132">Isolated rehearsal</text>
          <text x="176" y="216">Destination hosting</text>
          <text x="176" y="300">Post-cutover checks</text>
          <text x="176" y="384">Accepted release</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5">
          <text x="176" y="68">Cloudways · recoverable state</text>
          <text x="176" y="152">Schema &amp; workflow validation</text>
          <text x="176" y="236">Bluehost · staged cutover swap</text>
          <text x="176" y="320" fill="var(--link-blue)">Validation gate · HTTP &amp; flows</text>
          <text x="176" y="404">Cutover complete</text>
        </g>

        <rect x="28" y="440" width="296" height="36" rx="6" fill="var(--white)" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 3" />
        <text x="176" y="462" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--muted)">
          if validation fails → rollback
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
          Production hosting migration with a post-cutover validation gate and conditional rollback
          path.
        </p>
      </figcaption>
    </figure>
  );
}
