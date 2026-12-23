import styles from "@/app/projects/applynk/AppLynk.module.css";

const FOCAL_FILL = "color-mix(in srgb, var(--link-blue) 5%, var(--white))";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1120 396"
      role="img"
      aria-labelledby="baggage-arch-title baggage-arch-desc"
    >
      <title id="baggage-arch-title">Baggage Recovery Copilot — logical architecture</title>
      <desc id="baggage-arch-desc">
        The staff operations portal connects to the Next.js operations and copilot API, which validates operational
        context and streams replies from an external LLM. The passenger app and staff API access a shared FastAPI
        backend, including the team&apos;s ML risk model, backed by PostgreSQL.
      </desc>
      <defs>
        <marker id="baggage-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
        <marker id="baggage-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="500" letterSpacing="0.08em">
          <text x="32" y="36">APPLICATIONS</text>
          <text x="432" y="36">APPLICATION SERVICES</text>
          <text x="856" y="36">AI &amp; DATA</text>
        </g>
        <g stroke="var(--line)" strokeWidth="1">
          <path d="M32 48H292" />
          <path d="M432 48H720" />
          <path d="M856 48H1088" />
        </g>

        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2">
          <path d="M296 120H428" stroke="var(--link-blue)" markerStart="url(#baggage-arrow-blue)" markerEnd="url(#baggage-arrow-blue)" />
          <path d="M724 120H852" stroke="var(--link-blue)" strokeDasharray="4 4" markerStart="url(#baggage-arrow-blue)" markerEnd="url(#baggage-arrow-blue)" />
          <path d="M576 176V252" stroke="var(--muted)" markerStart="url(#baggage-arrow-gray)" markerEnd="url(#baggage-arrow-gray)" />
          <path d="M296 308H428" stroke="var(--muted)" markerStart="url(#baggage-arrow-gray)" markerEnd="url(#baggage-arrow-gray)" />
          <path d="M724 308H852" stroke="var(--muted)" markerStart="url(#baggage-arrow-gray)" markerEnd="url(#baggage-arrow-gray)" />
        </g>

        <g fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)">
          <text x="362" y="108" textAnchor="middle">API &amp; stream</text>
          <text x="788" y="108" textAnchor="middle" fill="var(--link-blue)">validated context</text>
          <text x="788" y="140" textAnchor="middle">streamed reply</text>
          <text x="590" y="218">transfers &amp; risk</text>
          <text x="362" y="296" textAnchor="middle">REST API</text>
          <text x="788" y="296" textAnchor="middle">read / write</text>
        </g>

        {/* Clients */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="32" y="68" width="260" height="104" rx="8" />
          <rect x="32" y="256" width="260" height="104" rx="8" />
          <rect x="432" y="256" width="288" height="104" rx="8" />
        </g>
        {/* Focal node */}
        <rect x="432" y="68" width="288" height="104" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />

        <g fill="var(--ink)" fontSize="18" fontWeight="600">
          <text x="52" y="106">Staff operations portal</text>
          <text x="52" y="294">Passenger app</text>
          <text x="452" y="104">Operations &amp; Copilot API</text>
          <text x="452" y="294">Shared backend</text>
        </g>
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11.5">
          <text x="52" y="134">Flight queue · AI Copilot</text>
          <text x="52" y="322">React Native · Baggage status</text>
          <text x="452" y="128" fill="var(--link-blue)">Next.js · Context validation</text>
          <text x="452" y="148">Streaming · Server-side cache</text>
          <text x="452" y="322">FastAPI · Team ML risk model</text>
        </g>

        {/* External provider */}
        <rect x="856" y="68" width="232" height="104" rx="8" fill="var(--white)" stroke="var(--muted)" strokeWidth="1" strokeDasharray="4 4" />
        <text x="876" y="106" fill="var(--ink)" fontSize="18" fontWeight="600">LLM provider</text>
        <text x="876" y="134" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11.5">External AI service</text>

        {/* Database cylinder */}
        <g stroke="var(--line)" strokeWidth="1">
          <path d="M856 268C856 260 908 256 972 256S1088 260 1088 268V348C1088 356 1036 360 972 360S856 356 856 348Z" fill="var(--paper)" />
          <ellipse cx="972" cy="268" rx="116" ry="12" fill="var(--white)" />
        </g>
        <text x="972" y="312" textAnchor="middle" fill="var(--ink)" fontSize="18" fontWeight="600">PostgreSQL</text>
        <text x="972" y="336" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11.5">Flights · bookings · bags</text>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 380 500"
      role="img"
      aria-labelledby="baggage-arch-mobile-title baggage-arch-mobile-desc"
    >
      <title id="baggage-arch-mobile-title">Baggage Recovery Copilot — logical architecture, mobile</title>
      <desc id="baggage-arch-mobile-desc">
        The staff operations portal connects to the Next.js operations and copilot API, which validates operational
        context and streams replies from an external LLM. The passenger app and staff API access a shared FastAPI
        backend, including the team&apos;s ML risk model, backed by PostgreSQL.
      </desc>
      <defs>
        <marker id="baggage-m-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
        <marker id="baggage-m-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2">
          <path d="M96 116V204" stroke="var(--link-blue)" markerStart="url(#baggage-m-arrow-blue)" markerEnd="url(#baggage-m-arrow-blue)" />
          <path d="M284 116V204" stroke="var(--muted)" markerStart="url(#baggage-m-arrow-gray)" markerEnd="url(#baggage-m-arrow-gray)" />
          <path d="M160 204V180H220V204" stroke="var(--muted)" markerStart="url(#baggage-m-arrow-gray)" markerEnd="url(#baggage-m-arrow-gray)" />
          <path d="M96 316V396" stroke="var(--link-blue)" strokeDasharray="4 3" markerStart="url(#baggage-m-arrow-blue)" markerEnd="url(#baggage-m-arrow-blue)" />
          <path d="M284 316V396" stroke="var(--muted)" markerStart="url(#baggage-m-arrow-gray)" markerEnd="url(#baggage-m-arrow-gray)" />
        </g>

        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
          <text x="104" y="150">API / stream</text>
          <text x="292" y="150">REST API</text>
          <text x="190" y="172" textAnchor="middle">transfers &amp; risk</text>
          <text x="104" y="348" fill="var(--link-blue)">validated ctx</text>
          <text x="104" y="364">streamed reply</text>
          <text x="292" y="356">read / write</text>
        </g>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="16" y="20" width="160" height="92" rx="8" />
          <rect x="204" y="20" width="160" height="92" rx="8" />
          <rect x="204" y="208" width="160" height="104" rx="8" />
        </g>
        <rect x="16" y="208" width="160" height="104" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />
        <rect x="16" y="400" width="160" height="80" rx="8" fill="var(--white)" stroke="var(--muted)" strokeWidth="1" strokeDasharray="4 3" />

        <g fill="var(--ink)" fontSize="14.5" fontWeight="600" textAnchor="middle">
          <text x="96" y="48">Staff operations<tspan x="96" dy="18">portal</tspan></text>
          <text x="284" y="56">Passenger app</text>
          <text x="96" y="236">Operations &amp;<tspan x="96" dy="18">Copilot API</tspan></text>
          <text x="284" y="248">Shared backend</text>
          <text x="96" y="434">LLM provider</text>
        </g>

        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">
          <text x="96" y="88">Flight queue · Copilot</text>
          <text x="284" y="76">React Native</text>
          <text x="284" y="92">Baggage status</text>
          <text x="96" y="276" fill="var(--link-blue)">Next.js · Validation</text>
          <text x="96" y="292">Streaming · Cache</text>
          <text x="284" y="272">FastAPI</text>
          <text x="284" y="288">Team ML risk model</text>
          <text x="96" y="454">External AI service</text>
        </g>

        <g stroke="var(--line)" strokeWidth="1">
          <path d="M204 412C204 405 240 400 284 400S364 405 364 412V468C364 475 328 480 284 480S204 475 204 468Z" fill="var(--paper)" />
          <ellipse cx="284" cy="412" rx="80" ry="10" fill="var(--white)" />
        </g>
        <text x="284" y="444" fill="var(--ink)" fontSize="14.5" fontWeight="600" textAnchor="middle">PostgreSQL</text>
        <text x="284" y="462" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">Flights · bookings</text>
      </g>
    </svg>
  );
}

export default function BaggageArchitectureDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-label="Baggage Recovery Copilot system architecture">
      <div className={styles.diagramViewport} role="region" aria-label="Baggage Recovery Copilot system architecture" tabIndex={0}>
        <DesktopDiagram />
        <MobileDiagram />
      </div>
      <figcaption className={styles.diagramCaption}>
        <p>Integrated prototype architecture; the standalone public preview runs on synthetic snapshot data.</p>
      </figcaption>
    </figure>
  );
}
