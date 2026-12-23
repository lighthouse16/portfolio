import styles from "./AppLynk.module.css";

const FOCAL_FILL = "color-mix(in srgb, var(--link-blue) 5%, var(--white))";

function SystemNode({ x, y, width, title, detail, focal = false, dashed = false }: {
  x: number;
  y: number;
  width: number;
  title: string;
  detail: string;
  focal?: boolean;
  dashed?: boolean;
}) {
  const center = x + width / 2;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height="76"
        rx="8"
        fill={focal ? FOCAL_FILL : dashed ? "var(--white)" : "var(--paper)"}
        stroke={focal ? "var(--link-blue)" : dashed ? "var(--muted)" : "var(--line)"}
        strokeWidth={focal ? "1.2" : "1"}
        strokeDasharray={dashed ? "4 4" : undefined}
      />
      <text x={center} y={y + 32} fontSize="17" fontWeight="600" fill="var(--ink)" textAnchor="middle">
        {title}
      </text>
      <text
        x={center}
        y={y + 54}
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={focal ? "var(--link-blue)" : "var(--muted)"}
        textAnchor="middle"
      >
        {detail}
      </text>
    </g>
  );
}

export function SystemDiagram() {
  return (
    <svg viewBox="0 0 1200 476" role="img" aria-labelledby="system-map-title system-map-desc">
      <title id="system-map-title">System architecture</title>
      <desc id="system-map-desc">GitHub Actions schedules Python workers that collect raw posts from websites and social media. Workers call a model gateway backed by Gemini and OpenRouter, then write validated records and tasks to PostgreSQL. The Next.js catalogue serves students. Operators manage listings and retry jobs through the admin portal and FastAPI.</desc>
      <defs>
        <marker id="system-map-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
        <marker id="system-map-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        {/* System boundary container */}
        <rect x="220" y="116" width="760" height="312" rx="10" fill="var(--white)" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 4" />
        <text x="600" y="138" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="500" letterSpacing="0.08em" fill="var(--muted)" textAnchor="middle">
          SYSTEM BOUNDARY
        </text>

        {/* Main data flow connectors */}
        <g fill="none" stroke="var(--link-blue)" strokeWidth="1.2" markerEnd="url(#system-map-blue)">
          <path d="M192 212H248" />
          <path d="M444 212H500" />
          <path d="M696 212H752" />
          <path d="M948 212H1004" />
        </g>

        {/* Control / API connectors */}
        <g fill="none" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 4" markerEnd="url(#system-map-gray)">
          <path d="M348 92V172" />
          <path d="M348 252V328" />
          <path d="M252 368H196" />
          <path d="M1008 368H952" />
          <path d="M756 368H700" />
          <path d="M600 332V256" />
        </g>

        <text x="360" y="294" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--muted)">model request</text>
        <text x="612" y="294" fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--muted)">job updates</text>

        {/* Top row */}
        <SystemNode x={252} y={16} width={192} title="GitHub Actions" detail="Scheduled runs" />
        <SystemNode x={24} y={176} width={168} title="Web & social" detail="Raw posts" />
        <SystemNode x={252} y={176} width={192} title="Python workers" detail="Extract · validate · publish" focal />

        {/* PostgreSQL cylinder */}
        <g stroke="var(--line)" strokeWidth="1">
          <path d="M504 188C504 180 548 176 600 176S696 180 696 188V240C696 248 652 252 600 252S504 248 504 240Z" fill="var(--paper)" />
          <ellipse cx="600" cy="188" rx="96" ry="11" fill="var(--white)" />
        </g>
        <text x="600" y="220" fontSize="17" fontWeight="600" fill="var(--ink)" textAnchor="middle">PostgreSQL</text>
        <text x="600" y="240" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)" textAnchor="middle">Records &amp; task queue</text>

        <SystemNode x={756} y={176} width={192} title="Public catalogue" detail="Next.js" />
        <SystemNode x={1008} y={176} width={168} title="Students" detail="Discover & apply" />

        {/* Bottom row */}
        <SystemNode x={24} y={332} width={168} title="LLM providers" detail="Gemini / OpenRouter" dashed />
        <SystemNode x={252} y={332} width={192} title="LLM gateway" detail="Routing & fallback" focal />
        <SystemNode x={504} y={332} width={192} title="Admin API" detail="FastAPI" />
        <SystemNode x={756} y={332} width={192} title="Admin portal" detail="Review & retry" />
        <SystemNode x={1008} y={332} width={168} title="Operator" detail="Manage catalogue" />

        {/* Legend */}
        <g fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--muted)">
          <path d="M24 452H56" fill="none" stroke="var(--link-blue)" strokeWidth="1.2" markerEnd="url(#system-map-blue)" />
          <text x="66" y="456">data flow</text>
          <path d="M160 452H192" fill="none" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="4 4" markerEnd="url(#system-map-gray)" />
          <text x="202" y="456">control / API request</text>
        </g>
      </g>
    </svg>
  );
}

function PipelineNode({ x, y, width, title, lines, variant = "default" }: {
  x: number;
  y: number;
  width: number;
  title: string;
  lines: string[];
  variant?: "default" | "focal" | "outcome";
}) {
  const center = x + width / 2;
  const twoLines = lines.length > 1;
  const fill = variant === "focal" ? FOCAL_FILL : variant === "outcome" ? "var(--white)" : "var(--paper)";
  const stroke = variant === "default" ? "var(--line)" : "var(--link-blue)";
  const strokeWidth = variant === "default" ? "1" : "1.2";

  return (
    <g>
      <rect x={x} y={y} width={width} height="84" rx="8" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <text x={center} y={y + (twoLines ? 30 : 34)} fontSize="16.5" fontWeight="600" fill="var(--ink)" textAnchor="middle">
        {title}
      </text>
      {twoLines ? (
        <text x={center} y={y + 52} fontFamily="var(--font-mono)" fontSize="11" fill={variant === "focal" ? "var(--link-blue)" : "var(--muted)"} textAnchor="middle">
          <tspan x={center} dy="0">{lines[0]}</tspan>
          <tspan x={center} dy="16" fill="var(--muted)">{lines[1]}</tspan>
        </text>
      ) : (
        <text x={center} y={y + 56} fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)" textAnchor="middle">
          {lines[0]}
        </text>
      )}
    </g>
  );
}

function MobilePipelineNode({ x, y, width, height, title, lines, variant = "default" }: {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  lines: string[];
  variant?: "default" | "focal" | "outcome";
}) {
  const center = x + width / 2;
  const twoLines = lines.length > 1;
  const fill = variant === "focal" ? FOCAL_FILL : variant === "outcome" ? "var(--white)" : "var(--paper)";
  const stroke = variant === "default" ? "var(--line)" : "var(--link-blue)";
  const strokeWidth = variant === "default" ? "1" : "1.2";

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="8" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <text x={center} y={y + (twoLines ? 26 : 28)} fontSize="14.5" fontWeight="600" fill="var(--ink)" textAnchor="middle">
        {title}
      </text>
      {twoLines ? (
        <text x={center} y={y + 44} fontFamily="var(--font-mono)" fontSize="10" fill={variant === "focal" ? "var(--link-blue)" : "var(--muted)"} textAnchor="middle">
          <tspan x={center} dy="0">{lines[0]}</tspan>
          <tspan x={center} dy="14" fill="var(--muted)">{lines[1]}</tspan>
        </text>
      ) : (
        <text x={center} y={y + 47} fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)" textAnchor="middle">
          {lines[0]}
        </text>
      )}
    </g>
  );
}

export function AnnouncementPipeline() {
  return (
    <>
      <svg className={styles.diagramDesktop} viewBox="0 0 1200 348" role="img" aria-labelledby="announcement-pipeline-title announcement-pipeline-desc">
        <title id="announcement-pipeline-title">From raw posts to listings</title>
        <desc id="announcement-pipeline-desc">Raw posts flow horizontally from Collect through Deduplicate, AI extraction, and Quality checks. Quality checks route valid listings to Publish listing, uncertain candidates above to Manual review, and invalid records below to Reject.</desc>
        <defs>
          <marker id="pipeline-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
            <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
          </marker>
          <marker id="pipeline-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
            <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
          </marker>
        </defs>

        <g fontFamily="var(--font-google)">
          {/* Secondary branches */}
          <g fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#pipeline-gray)">
            <path d="M936 168V64H964" />
            <path d="M936 168V272H964" />
          </g>

          {/* Primary horizontal flow */}
          <g fill="none" stroke="var(--link-blue)" strokeWidth="1.2" markerEnd="url(#pipeline-blue)">
            <path d="M196 168H228" />
            <path d="M416 168H448" />
            <path d="M660 168H692" />
            <path d="M908 168H964" />
          </g>

          <PipelineNode x={24} y={128} width={172} title="Collect" lines={["Web & social posts"]} />
          <PipelineNode x={232} y={128} width={184} title="Deduplicate" lines={["Exact & near matches"]} />
          <PipelineNode x={452} y={128} width={208} title="AI extraction" lines={["Deadline, eligibility,", "application link"]} />
          <PipelineNode x={696} y={128} width={212} title="Quality checks" lines={["Verify source facts,", "confidence scoring"]} variant="focal" />

          <PipelineNode x={968} y={24} width={208} title="Manual review" lines={["Uncertain candidates"]} />
          <PipelineNode x={968} y={128} width={208} title="Publish listing" lines={["Searchable catalogue"]} variant="outcome" />
          <PipelineNode x={968} y={232} width={208} title="Reject" lines={["Invalid records"]} />

          <g fontFamily="var(--font-mono)" fontSize="10.5" fill="var(--muted)">
            <path d="M24 328H56" fill="none" stroke="var(--link-blue)" strokeWidth="1.2" markerEnd="url(#pipeline-blue)" />
            <text x="66" y="332">primary processing flow</text>
            <path d="M268 328H300" fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#pipeline-gray)" />
            <text x="310" y="332">alternative outcomes</text>
          </g>
        </g>
      </svg>

      <svg className={styles.diagramMobile} viewBox="0 0 380 628" role="img" aria-labelledby="announcement-pipeline-mobile-title announcement-pipeline-mobile-desc">
        <title id="announcement-pipeline-mobile-title">From raw posts to listings</title>
        <desc id="announcement-pipeline-mobile-desc">Raw posts flow vertically from Collect through Deduplicate, AI extraction, and Quality checks to Publish listing, with alternative branches to Manual review and Reject.</desc>
        <defs>
          <marker id="pipeline-mobile-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
            <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
          </marker>
          <marker id="pipeline-mobile-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
            <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
          </marker>
        </defs>

        <g fontFamily="var(--font-google)">
          <g fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#pipeline-mobile-gray)">
            <path d="M52 336H16V536H32" />
            <path d="M328 336H364V536H348" />
          </g>

          <g fill="none" stroke="var(--link-blue)" strokeWidth="1.2" markerEnd="url(#pipeline-mobile-blue)">
            <path d="M190 80V104" />
            <path d="M190 172V196" />
            <path d="M190 272V296" />
            <path d="M190 372V404" />
          </g>

          <MobilePipelineNode x={52} y={16} width={276} height={64} title="Collect" lines={["Web & social posts"]} />
          <MobilePipelineNode x={52} y={108} width={276} height={64} title="Deduplicate" lines={["Exact & near matches"]} />
          <MobilePipelineNode x={52} y={200} width={276} height={72} title="AI extraction" lines={["Deadline, eligibility,", "application link"]} />
          <MobilePipelineNode x={52} y={300} width={276} height={72} title="Quality checks" lines={["Verify source facts,", "confidence scoring"]} variant="focal" />

          <MobilePipelineNode x={60} y={408} width={260} height={64} title="Publish listing" lines={["Searchable catalogue"]} variant="outcome" />
          <MobilePipelineNode x={36} y={504} width={148} height={64} title="Manual review" lines={["Uncertain candidates"]} />
          <MobilePipelineNode x={196} y={504} width={148} height={64} title="Reject" lines={["Invalid records"]} />

          <g fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)">
            <path d="M24 600H52" fill="none" stroke="var(--link-blue)" strokeWidth="1.2" markerEnd="url(#pipeline-mobile-blue)" />
            <text x="60" y="604">primary flow</text>
            <path d="M168 600H196" fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#pipeline-mobile-gray)" />
            <text x="204" y="604">alternative outcomes</text>
          </g>
        </g>
      </svg>
    </>
  );
}
