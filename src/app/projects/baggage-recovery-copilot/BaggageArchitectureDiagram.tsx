import styles from "@/app/projects/applynk/AppLynk.module.css";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1120 406"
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
        <marker
          id="baggage-arrow-blue"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          orient="auto-start-reverse"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
        <marker
          id="baggage-arrow-gray"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          orient="auto-start-reverse"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
      </defs>

      <rect
        x=".75"
        y=".75"
        width="1118.5"
        height="404.5"
        rx="14"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      <g fontFamily="var(--font-google)">
        {/* Column headings align with node content and are clear of every connector. */}
        <g fill="var(--muted)" fontSize="15" fontWeight="500">
          <text x="32" y="39">Applications</text>
          <text x="431" y="39">Application services</text>
          <text x="858" y="39">AI &amp; data</text>
        </g>
        <g stroke="var(--line)" strokeWidth="1">
          <path d="M32 53H292" />
          <path d="M431 53H719" />
          <path d="M858 53H1088" />
        </g>

        {/* Connections are routed before nodes; labels sit above or beside lines. */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
          <path
            d="M300 123H423"
            stroke="var(--link-blue)"
            markerStart="url(#baggage-arrow-blue)"
            markerEnd="url(#baggage-arrow-blue)"
          />
          <path
            d="M727 123H850"
            stroke="var(--link-blue)"
            strokeDasharray="5 4"
            markerStart="url(#baggage-arrow-blue)"
            markerEnd="url(#baggage-arrow-blue)"
          />
          <path
            d="M575 180V256"
            stroke="var(--muted)"
            markerStart="url(#baggage-arrow-gray)"
            markerEnd="url(#baggage-arrow-gray)"
          />
          <path
            d="M300 315H423"
            stroke="var(--muted)"
            markerStart="url(#baggage-arrow-gray)"
            markerEnd="url(#baggage-arrow-gray)"
          />
          <path
            d="M727 315H850"
            stroke="var(--muted)"
            markerStart="url(#baggage-arrow-gray)"
            markerEnd="url(#baggage-arrow-gray)"
          />
        </g>

        <g fontSize="14.5" fontWeight="400" fill="var(--muted)">
          <text x="361.5" y="111" textAnchor="middle">API &amp; streaming</text>
          <text x="788.5" y="109" textAnchor="middle" fill="var(--link-blue)" fontWeight="500">
            Validated context
          </text>
          <text x="788.5" y="144" textAnchor="middle">Streamed reply</text>
          <text x="591" y="222">Transfers &amp; risk</text>
          <text x="361.5" y="303" textAnchor="middle">REST API</text>
          <text x="788.5" y="303" textAnchor="middle">Read / write</text>
        </g>

        {/* Clients */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4">
          <rect x="32" y="72" width="260" height="102" rx="8" />
          <rect x="32" y="264" width="260" height="102" rx="8" />
        </g>
        <g fill="var(--ink)" fontSize="21" fontWeight="600">
          <text x="52" y="113">Staff operations portal</text>
          <text x="52" y="305">Passenger app</text>
        </g>
        <g fill="var(--muted)" fontSize="16">
          <text x="52" y="139">Flight queue · AI Copilot</text>
          <text x="52" y="331">React Native · Baggage status</text>
        </g>

        {/* Services */}
        <rect
          x="431"
          y="72"
          width="288"
          height="102"
          rx="8"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.8"
        />
        <rect
          x="431"
          y="264"
          width="288"
          height="102"
          rx="8"
          fill="var(--paper)"
          stroke="var(--line)"
          strokeWidth="1.4"
        />
        <g fill="var(--ink)" fontSize="21" fontWeight="600">
          <text x="451" y="105">Operations &amp; Copilot API</text>
          <text x="451" y="305">Shared backend</text>
        </g>
        <g fill="var(--muted)" fontSize="16">
          <text x="451" y="130">Next.js · Context validation</text>
          <text x="451" y="152">Streaming · Server-side cache</text>
          <text x="451" y="331">FastAPI · Team ML risk model</text>
        </g>

        {/* External provider and database */}
        <rect
          x="858"
          y="72"
          width="230"
          height="102"
          rx="8"
          fill="var(--white)"
          stroke="var(--muted)"
          strokeWidth="1.4"
          strokeDasharray="5 4"
        />
        <text x="878" y="113" fill="var(--ink)" fontSize="21" fontWeight="600">LLM provider</text>
        <text x="878" y="139" fill="var(--muted)" fontSize="16">External AI service</text>

        <g stroke="var(--line)" strokeWidth="1.4">
          <path
            d="M858 277C858 269 909.5 264 973 264S1088 269 1088 277V353C1088 361 1036.5 366 973 366S858 361 858 353Z"
            fill="var(--paper)"
          />
          <ellipse cx="973" cy="277" rx="115" ry="13" fill="var(--white)" />
        </g>
        <text x="973" y="318" textAnchor="middle" fill="var(--ink)" fontSize="21" fontWeight="600">PostgreSQL</text>
        <text x="973" y="342" textAnchor="middle" fill="var(--muted)" fontSize="15.5">
          Flights · bookings · bags
        </text>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 380 510"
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
        <marker
          id="baggage-m-arrow-blue"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          orient="auto-start-reverse"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
        <marker
          id="baggage-m-arrow-gray"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          orient="auto-start-reverse"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
      </defs>

      <rect
        x=".6"
        y=".6"
        width="378.8"
        height="508.8"
        rx="12"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
          <path
            d="M95 119V207"
            stroke="var(--link-blue)"
            markerStart="url(#baggage-m-arrow-blue)"
            markerEnd="url(#baggage-m-arrow-blue)"
          />
          <path
            d="M285 119V207"
            stroke="var(--muted)"
            markerStart="url(#baggage-m-arrow-gray)"
            markerEnd="url(#baggage-m-arrow-gray)"
          />
          <path
            d="M159 207V182H221V207"
            stroke="var(--muted)"
            markerStart="url(#baggage-m-arrow-gray)"
            markerEnd="url(#baggage-m-arrow-gray)"
          />
          <path
            d="M95 321V400"
            stroke="var(--link-blue)"
            strokeDasharray="4 3"
            markerStart="url(#baggage-m-arrow-blue)"
            markerEnd="url(#baggage-m-arrow-blue)"
          />
          <path
            d="M285 321V400"
            stroke="var(--muted)"
            markerStart="url(#baggage-m-arrow-gray)"
            markerEnd="url(#baggage-m-arrow-gray)"
          />
        </g>

        <g fill="var(--muted)" fontSize="11.5">
          <text x="106" y="152">API / stream</text>
          <text x="296" y="152">REST API</text>
          <text x="190" y="174" textAnchor="middle">Transfers &amp; risk</text>
          <text x="106" y="354" fill="var(--link-blue)" fontWeight="500">Validated context</text>
          <text x="106" y="370">Streamed reply</text>
          <text x="296" y="364">Read / write</text>
        </g>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2">
          <rect x="14" y="22" width="162" height="91" rx="7" />
          <rect x="204" y="22" width="162" height="91" rx="7" />
          <rect x="204" y="213" width="162" height="103" rx="7" />
        </g>
        <rect
          x="14"
          y="213"
          width="162"
          height="103"
          rx="7"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.7"
        />
        <rect
          x="14"
          y="406"
          width="162"
          height="82"
          rx="7"
          fill="var(--white)"
          stroke="var(--muted)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        <g fill="var(--ink)" fontSize="16" fontWeight="600" textAnchor="middle">
          <text x="95" y="49">
            Staff operations
            <tspan x="95" dy="18">portal</tspan>
          </text>
          <text x="285" y="58">Passenger app</text>
          <text x="95" y="240">
            Operations &amp;
            <tspan x="95" dy="18">Copilot API</tspan>
          </text>
          <text x="285" y="252">Shared backend</text>
          <text x="95" y="440">LLM provider</text>
        </g>

        <g fill="var(--muted)" fontSize="12.5" textAnchor="middle">
          <text x="95" y="87">Flight queue · AI Copilot</text>
          <text x="285" y="77">React Native</text>
          <text x="285" y="93">Baggage status</text>
          <text x="95" y="279" fontSize="11.5">Next.js · Context validation</text>
          <text x="95" y="296">Streaming · Cache</text>
          <text x="285" y="275">FastAPI</text>
          <text x="285" y="292">Team ML risk model</text>
          <text x="95" y="459">External AI service</text>
        </g>

        <g stroke="var(--line)" strokeWidth="1.2">
          <path
            d="M204 416C204 409 240 406 285 406S366 409 366 416V478C366 485 330 488 285 488S204 485 204 478Z"
            fill="var(--paper)"
          />
          <ellipse cx="285" cy="416" rx="81" ry="10" fill="var(--white)" />
        </g>
        <text x="285" y="449" fill="var(--ink)" fontSize="16" fontWeight="600" textAnchor="middle">PostgreSQL</text>
        <text x="285" y="468" fill="var(--muted)" fontSize="12.5" textAnchor="middle">
          Flights · bookings · bags
        </text>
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
