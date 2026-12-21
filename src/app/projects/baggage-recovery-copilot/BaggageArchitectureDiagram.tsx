import styles from "@/app/projects/applynk/AppLynk.module.css";

function SystemNode({
  x,
  y,
  width,
  height = 82,
  title,
  lines,
  dashed = false,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  title: string;
  lines: string[];
  dashed?: boolean;
}) {
  const center = x + width / 2;
  const twoLines = lines.length > 1;
  const titleY = twoLines ? y + 32 : y + height * 0.42;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="8"
        fill="var(--white)"
        stroke={dashed ? "var(--muted)" : "var(--line)"}
        strokeWidth="1.5"
        strokeDasharray={dashed ? "5 5" : undefined}
      />
      <text x={center} y={titleY} fontSize="19" fontWeight="600" fill="var(--ink)" textAnchor="middle">
        {title}
      </text>
      {twoLines ? (
        <text x={center} y={y + 55} fontSize="15" fill="var(--muted)" textAnchor="middle">
          <tspan x={center} dy="0">{lines[0]}</tspan>
          <tspan x={center} dy="19">{lines[1]}</tspan>
        </text>
      ) : (
        <text x={center} y={y + height * 0.72} fontSize="15" fill="var(--muted)" textAnchor="middle">
          {lines[0]}
        </text>
      )}
    </g>
  );
}

function MobileNode({
  x,
  y,
  width,
  height,
  titleLines,
  detailLines,
  dashed = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  titleLines: string[];
  detailLines: string[];
  dashed?: boolean;
}) {
  const center = x + width / 2;
  const isTwoTitle = titleLines.length > 1;
  const titleStartY = isTwoTitle ? y + 25 : y + 29;
  const detailStartY = isTwoTitle ? y + 59 : y + 48;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="8"
        fill="var(--white)"
        stroke={dashed ? "var(--muted)" : "var(--line)"}
        strokeWidth="1.5"
        strokeDasharray={dashed ? "4 4" : undefined}
      />
      <text x={center} y={titleStartY} fontSize="13.5" fontWeight="600" fill="var(--ink)" textAnchor="middle">
        {titleLines.map((line, i) => (
          <tspan key={line} x={center} dy={i === 0 ? 0 : 16}>{line}</tspan>
        ))}
      </text>
      <text x={center} y={detailStartY} fontSize="11.5" fill="var(--muted)" textAnchor="middle">
        {detailLines.map((line, i) => (
          <tspan key={line} x={center} dy={i === 0 ? 0 : 14}>{line}</tspan>
        ))}
      </text>
    </g>
  );
}

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1200 568"
      role="img"
      aria-labelledby="baggage-arch-title baggage-arch-desc"
    >
      <title id="baggage-arch-title">Baggage Recovery Copilot integrated prototype architecture</title>
      <desc id="baggage-arch-desc">
        Layered logical view across Client, Service and Data layers. Staff operations portal connects bidirectionally
        to the Next.js Operations and AI API. Passenger app connects bidirectionally to the shared FastAPI backend,
        which runs the team ML risk inference model and connects to PostgreSQL. The Operations and AI API connects
        to the shared FastAPI backend and sends only validated operational context (excluding PII and PNR) to the
        external LLM provider.
      </desc>
      <defs>
        <marker id="baggage-blue-end" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--link-blue)" />
        </marker>
        <marker id="baggage-blue-start" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M7 0 L0 3.5 L7 7 Z" fill="var(--link-blue)" />
        </marker>
        <marker id="baggage-gray-end" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--muted)" />
        </marker>
        <marker id="baggage-gray-start" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M7 0 L0 3.5 L7 7 Z" fill="var(--muted)" />
        </marker>
      </defs>

      {/* Layer containers */}
      <rect x="414" y="20" width="762" height="130" rx="12" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="438" y="42" fontSize="14.5" fontWeight="500" fill="var(--muted)">Client layer</text>

      <rect x="414" y="198" width="762" height="156" rx="12" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="438" y="222" fontSize="14.5" fontWeight="500" fill="var(--muted)">Service layer · Integrated prototype</text>

      <rect x="414" y="402" width="762" height="112" rx="12" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="438" y="426" fontSize="14.5" fontWeight="500" fill="var(--muted)">Data layer</text>

      {/* External service label */}
      <text x="129" y="226" fontSize="14.5" fontWeight="500" fill="var(--muted)" textAnchor="middle">External service</text>

      {/* Connectors */}
      <g
        fill="none"
        stroke="var(--link-blue)"
        strokeWidth="2"
        markerStart="url(#baggage-blue-start)"
        markerEnd="url(#baggage-blue-end)"
      >
        <path d="M572 134 V238" />
        <path d="M1018 134 V238" />
        <path d="M708 285 H882" />
        <path d="M1018 332 V418" />
      </g>

      <path
        d="M436 285 H236"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="1.8"
        strokeDasharray="5 6"
        markerStart="url(#baggage-gray-start)"
        markerEnd="url(#baggage-gray-end)"
      />

      {/* Connector labels */}
      <text x="584" y="179" fontSize="14.5" fill="var(--muted)">UI &amp; streaming</text>
      <text x="1030" y="179" fontSize="14.5" fill="var(--muted)">REST API</text>
      <text x="795" y="273" fontSize="14.5" fill="var(--muted)" textAnchor="middle">Transfers &amp; risk</text>
      <text x="1030" y="383" fontSize="14.5" fill="var(--muted)">Read / write</text>

      <text x="324" y="272" fontSize="14.5" fontWeight="500" fill="var(--ink)" textAnchor="middle">Validated context</text>
      <text x="324" y="307" fontSize="13.5" fill="var(--muted)" textAnchor="middle">Excludes PII &amp; PNR</text>

      {/* Nodes */}
      <SystemNode
        x={438}
        y={54}
        width={268}
        height={78}
        title="Staff operations portal"
        lines={["Web workspace"]}
      />
      <SystemNode
        x={884}
        y={54}
        width={268}
        height={78}
        title="Passenger app"
        lines={["React Native / Expo"]}
      />

      <SystemNode
        x={24}
        y={240}
        width={210}
        height={90}
        title="LLM provider"
        lines={["External AI model"]}
        dashed
      />
      <SystemNode
        x={438}
        y={240}
        width={268}
        height={90}
        title="Operations & AI API"
        lines={["Next.js · AI Copilot", "Validates context & cache"]}
      />
      <SystemNode
        x={884}
        y={240}
        width={268}
        height={90}
        title="Shared backend"
        lines={["FastAPI · Operational API", "Team ML risk inference"]}
      />

      {/* PostgreSQL cylinder */}
      <g>
        <path
          d="M898 431 Q898 420 1018 420 Q1138 420 1138 431 V487 Q1138 498 1018 498 Q898 498 898 487 Z"
          fill="var(--white)"
          stroke="var(--muted)"
          strokeWidth="1.5"
        />
        <path d="M898 431 Q898 442 1018 442 Q1138 442 1138 431" fill="none" stroke="var(--muted)" strokeWidth="1.3" />
        <text x="1018" y="464" fontSize="19" fontWeight="600" fill="var(--ink)" textAnchor="middle">PostgreSQL</text>
        <text x="1018" y="485" fontSize="14.5" fill="var(--muted)" textAnchor="middle">Flights, bags &amp; risk records</text>
      </g>

      {/* Legend */}
      <g fontSize="14.5" fill="var(--muted)">
        <path
          d="M28 543 H70"
          fill="none"
          stroke="var(--link-blue)"
          strokeWidth="2"
          markerStart="url(#baggage-blue-start)"
          markerEnd="url(#baggage-blue-end)"
        />
        <text x="82" y="548">Operational &amp; API flow</text>

        <path
          d="M294 543 H336"
          fill="none"
          stroke="var(--muted)"
          strokeWidth="1.8"
          strokeDasharray="5 6"
          markerStart="url(#baggage-gray-start)"
          markerEnd="url(#baggage-gray-end)"
        />
        <text x="348" y="548">Validated AI context request</text>

        <rect
          x="592"
          y="535"
          width="24"
          height="16"
          rx="3"
          fill="var(--white)"
          stroke="var(--muted)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <text x="626" y="548">External service</text>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 380 618"
      role="img"
      aria-labelledby="baggage-arch-mobile-title baggage-arch-mobile-desc"
    >
      <title id="baggage-arch-mobile-title">Baggage Recovery Copilot integrated prototype architecture</title>
      <desc id="baggage-arch-mobile-desc">
        Mobile layered view across Client, Service, External and Data layers showing bidirectional connections between
        the Staff operations portal, Operations and AI API, external LLM provider (validated context excluding PII
        and PNR), Passenger app, shared FastAPI backend (team ML risk inference) and PostgreSQL.
      </desc>
      <defs>
        <marker id="baggage-m-blue-end" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L6.5 3.25 L0 6.5 Z" fill="var(--link-blue)" />
        </marker>
        <marker id="baggage-m-blue-start" markerWidth="6.5" markerHeight="6.5" refX="1" refY="3.25" orient="auto" markerUnits="strokeWidth">
          <path d="M6.5 0 L0 3.25 L6.5 6.5 Z" fill="var(--link-blue)" />
        </marker>
        <marker id="baggage-m-gray-end" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L6.5 3.25 L0 6.5 Z" fill="var(--muted)" />
        </marker>
        <marker id="baggage-m-gray-start" markerWidth="6.5" markerHeight="6.5" refX="1" refY="3.25" orient="auto" markerUnits="strokeWidth">
          <path d="M6.5 0 L0 3.25 L6.5 6.5 Z" fill="var(--muted)" />
        </marker>
      </defs>

      {/* Layer containers */}
      <rect x="14" y="14" width="352" height="122" rx="10" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="500" fill="var(--muted)">Client layer</text>

      <rect x="14" y="186" width="352" height="196" rx="10" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="150" y="206" fontSize="11.5" fontWeight="500" fill="var(--muted)" textAnchor="middle">Service layer</text>

      <rect x="14" y="454" width="168" height="104" rx="10" fill="var(--white)" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 4" />
      <text x="64" y="473" fontSize="11" fontWeight="500" fill="var(--muted)" textAnchor="start">External service</text>

      <rect x="198" y="454" width="168" height="104" rx="10" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="262" y="473" fontSize="11" fontWeight="500" fill="var(--muted)" textAnchor="start">Data layer</text>

      {/* Blue connectors (placed clear of all text labels) */}
      <g
        fill="none"
        stroke="var(--link-blue)"
        strokeWidth="1.8"
        markerStart="url(#baggage-m-blue-start)"
        markerEnd="url(#baggage-m-blue-end)"
      >
        <path d="M62 126 V218" />
        <path d="M238 126 V218" />
        <path d="M148 318 V352 H224 V318" />
        <path d="M250 318 V484" />
      </g>

      {/* Gray dashed connector to LLM (clear of all text labels) */}
      <path
        d="M52 318 V482"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="1.6"
        strokeDasharray="4 4"
        markerStart="url(#baggage-m-gray-start)"
        markerEnd="url(#baggage-m-gray-end)"
      />

      {/* Connector labels positioned beside connectors (zero line overlap) */}
      <g fontSize="11" fill="var(--muted)">
        <text x="72" y="165" textAnchor="start">UI &amp; streaming</text>
        <text x="248" y="165" textAnchor="start">REST API</text>
        <text x="186" y="370" textAnchor="middle">Transfers &amp; risk</text>
        <text x="260" y="421" textAnchor="start">Read / write</text>

        <text x="62" y="413" fontWeight="500" fill="var(--ink)" textAnchor="start">Validated context</text>
        <text x="62" y="428" textAnchor="start">Excludes PII &amp; PNR</text>
      </g>

      {/* Nodes */}
      <MobileNode
        x={26}
        y={46}
        width={152}
        height={78}
        titleLines={["Staff operations", "portal"]}
        detailLines={["Web workspace"]}
      />
      <MobileNode
        x={202}
        y={46}
        width={152}
        height={78}
        titleLines={["Passenger app"]}
        detailLines={["React Native / Expo"]}
      />

      <MobileNode
        x={26}
        y={220}
        width={152}
        height={96}
        titleLines={["Operations &", "AI API"]}
        detailLines={["Next.js · AI Copilot", "Context & cache"]}
      />
      <MobileNode
        x={202}
        y={220}
        width={152}
        height={96}
        titleLines={["Shared backend"]}
        detailLines={["FastAPI · Ops API", "Team ML risk model"]}
      />

      <MobileNode
        x={26}
        y={484}
        width={144}
        height={62}
        titleLines={["LLM provider"]}
        detailLines={["External AI model"]}
        dashed
      />

      {/* Mobile PostgreSQL cylinder */}
      <g>
        <path
          d="M210 492 Q210 484 282 484 Q354 484 354 492 V538 Q354 546 282 546 Q210 546 210 538 Z"
          fill="var(--white)"
          stroke="var(--muted)"
          strokeWidth="1.4"
        />
        <path d="M210 492 Q210 500 282 500 Q354 500 354 492" fill="none" stroke="var(--muted)" strokeWidth="1.2" />
        <text x="282" y="519" fontSize="13.5" fontWeight="600" fill="var(--ink)" textAnchor="middle">PostgreSQL</text>
        <text x="282" y="535" fontSize="10.5" fill="var(--muted)" textAnchor="middle">Flights, bags &amp; risk</text>
      </g>

      {/* Legend */}
      <g fontSize="11.5" fill="var(--muted)">
        <path
          d="M22 582 H52"
          fill="none"
          stroke="var(--link-blue)"
          strokeWidth="1.8"
          markerStart="url(#baggage-m-blue-start)"
          markerEnd="url(#baggage-m-blue-end)"
        />
        <text x="60" y="586">Operational &amp; API flow</text>

        <path
          d="M198 582 H228"
          fill="none"
          stroke="var(--muted)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          markerStart="url(#baggage-m-gray-start)"
          markerEnd="url(#baggage-m-gray-end)"
        />
        <text x="236" y="586">Validated AI request</text>
      </g>
    </svg>
  );
}

export default function BaggageArchitectureDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-labelledby="baggage-architecture-heading">
      <div className={styles.diagramHeader}>
        <h3 id="baggage-architecture-heading">System architecture</h3>
      </div>
      <div className={styles.diagramViewport} role="region" aria-labelledby="baggage-architecture-heading" tabIndex={0}>
        <DesktopDiagram />
        <MobileDiagram />
      </div>
      <figcaption className={styles.diagramCaption}>
        <p>The team&apos;s ML model estimates transfer risk. The Copilot uses validated flight and baggage information to explain operational exceptions and support staff decisions.</p>
        <p>Integrated prototype architecture; the standalone public preview runs on synthetic snapshot data.</p>
      </figcaption>
    </figure>
  );
}
