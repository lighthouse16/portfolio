import styles from "./AppLynk.module.css";

function SystemNode({ x, y, width, title, detail }: {
  x: number;
  y: number;
  width: number;
  title: string;
  detail: string;
}) {
  const center = x + width / 2;

  return (
    <g>
      <rect x={x} y={y} width={width} height="76" rx="8" fill="var(--white)" stroke="var(--line)" strokeWidth="1.5" />
      <text x={center} y={y + 32} fontSize="20" fontWeight="600" fill="var(--ink)" textAnchor="middle">{title}</text>
      <text x={center} y={y + 54} fontSize="16" fill="var(--muted)" textAnchor="middle">{detail}</text>
    </g>
  );
}

export function SystemDiagram() {
  return (
    <svg viewBox="0 0 1200 480" role="img" aria-labelledby="system-map-title system-map-desc">
      <title id="system-map-title">System architecture</title>
      <desc id="system-map-desc">GitHub Actions schedules Python workers that collect announcements from websites and social media. Workers call a model gateway backed by Gemini and OpenRouter, then write validated records and tasks to PostgreSQL. The Next.js catalogue serves students. Operators manage listings and retry jobs through the admin portal and FastAPI.</desc>
      <defs>
        <marker id="system-map-blue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--link-blue)" />
        </marker>
        <marker id="system-map-gray" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--muted)" />
        </marker>
      </defs>

      <rect x="218" y="115" width="764" height="312" rx="12" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="5 6" />
      <text x="480" y="140" fontSize="16" fontWeight="500" fill="var(--muted)">System boundary</text>

      {/* Scheduled ingestion and the main data flow. */}
      <SystemNode x={250} y={16} width={190} title="GitHub Actions" detail="Scheduled runs" />
      <SystemNode x={24} y={174} width={166} title="Web & social" detail="Announcements" />
      <SystemNode x={250} y={174} width={190} title="Python workers" detail="Extract, validate, publish" />

      <g>
        <path d="M505 185 Q505 174 600 174 Q695 174 695 185 V239 Q695 250 600 250 Q505 250 505 239 Z" fill="var(--white)" stroke="var(--muted)" strokeWidth="1.5" />
        <path d="M505 185 Q505 196 600 196 Q695 196 695 185" fill="none" stroke="var(--muted)" strokeWidth="1.3" />
        <text x="600" y="218" fontSize="20" fontWeight="600" fill="var(--ink)" textAnchor="middle">PostgreSQL</text>
        <text x="600" y="239" fontSize="16" fill="var(--muted)" textAnchor="middle">Records &amp; task queue</text>
      </g>

      <SystemNode x={760} y={174} width={190} title="Public catalogue" detail="Next.js" />
      <SystemNode x={1010} y={174} width={166} title="Students" detail="Discover & apply" />

      <g fill="none" stroke="var(--link-blue)" strokeWidth="2" markerEnd="url(#system-map-blue)">
        <path d="M190 212 H250" />
        <path d="M440 212 H505" />
        <path d="M695 212 H760" />
        <path d="M950 212 H1010" />
      </g>

      {/* Model access and the operator's control flow. */}
      <SystemNode x={24} y={330} width={166} title="LLM providers" detail="Gemini / OpenRouter" />
      <SystemNode x={250} y={330} width={190} title="LLM gateway" detail="Routing & fallback" />
      <SystemNode x={505} y={330} width={190} title="Admin API" detail="FastAPI" />
      <SystemNode x={760} y={330} width={190} title="Admin portal" detail="Review & retry" />
      <SystemNode x={1010} y={330} width={166} title="Operator" detail="Manage catalogue" />

      <g fill="none" stroke="var(--muted)" strokeWidth="1.6" strokeDasharray="5 6" markerEnd="url(#system-map-gray)">
        <path d="M345 92 V174" />
        <path d="M345 250 V330" />
        <path d="M250 368 H190" />
        <path d="M1010 368 H950" />
        <path d="M760 368 H695" />
        <path d="M600 330 V250" />
      </g>
      <text x="357" y="290" fontSize="16" fill="var(--muted)">Model request</text>
      <text x="612" y="290" fontSize="16" fill="var(--muted)">Job updates</text>

      <g fontSize="16" fill="var(--muted)">
        <path d="M24 453 H60" fill="none" stroke="var(--link-blue)" strokeWidth="2" markerEnd="url(#system-map-blue)" />
        <text x="72" y="458">Data flow</text>
        <path d="M196 453 H232" fill="none" stroke="var(--muted)" strokeWidth="1.6" strokeDasharray="5 6" markerEnd="url(#system-map-gray)" />
        <text x="244" y="458">Control / API request</text>
      </g>
    </svg>
  );
}

export function WorkerSequence() {
  return (
    <svg viewBox="0 93 1420 522" role="img" aria-labelledby="worker-sequence-title worker-sequence-desc">
      <title id="worker-sequence-title">Worker ownership sequence</title>
      <desc id="worker-sequence-desc">The extraction worker claims a raw post and enqueues a publish task with its worker ID. The publishing worker claims the task, transfers the raw-post lease, and verifies ownership before saving the listing. Expired leases are recovered for retry.</desc>
      <defs>
        <marker id="worker-sequence-blue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--link-blue)"/>
        </marker>
        <marker id="worker-sequence-gray" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--muted)"/>
        </marker>
      </defs>
      <rect width="1420" height="650" fill="var(--white)"/>
      <rect x="60" y="112" width="290" height="66" rx="4" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5"/>
      <text x="205" y="139" fontSize="21" fontWeight="600" fill="var(--ink)" textAnchor="middle">ExtractWorker</text>
      <text x="205" y="160" fontSize="17" fill="var(--muted)" textAnchor="middle">Worker A</text>
      <path d="M205,178 L205,554" fill="none" stroke="var(--muted)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 6"/>
      <rect x="565" y="112" width="290" height="66" rx="4" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5"/>
      <text x="710" y="139" fontSize="21" fontWeight="600" fill="var(--ink)" textAnchor="middle">PostgreSQL</text>
      <text x="710" y="160" fontSize="17" fill="var(--muted)" textAnchor="middle">Raw posts / task queue</text>
      <path d="M710,178 L710,554" fill="none" stroke="var(--muted)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 6"/>
      <rect x="1070" y="112" width="290" height="66" rx="4" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5"/>
      <text x="1215" y="139" fontSize="21" fontWeight="600" fill="var(--ink)" textAnchor="middle">PublishWorker</text>
      <text x="1215" y="160" fontSize="17" fill="var(--muted)" textAnchor="middle">Worker B</text>
      <path d="M1215,178 L1215,554" fill="none" stroke="var(--muted)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 6"/>
      <path d="M205,222 L710,222" fill="none" stroke="var(--link-blue)" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#worker-sequence-blue)"/>
      <text x="457.5" y="213" fontSize="18" fontWeight="500" fill="var(--link-blue)" textAnchor="middle">Claim available raw post</text>
      <text x="457.5" y="245" className={styles.diagramCode} fontSize="16" fill="var(--muted)" textAnchor="middle">FOR UPDATE SKIP LOCKED</text>
      <path d="M710,282 L205,282" fill="none" stroke="var(--muted)" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 6" markerEnd="url(#worker-sequence-gray)"/>
      <text x="457.5" y="273" fontSize="18" fontWeight="500" fill="var(--muted)" textAnchor="middle">Return row + lease A</text>
      <path d="M205,329 L710,329" fill="none" stroke="var(--link-blue)" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#worker-sequence-blue)"/>
      <text x="457.5" y="320" fontSize="18" fontWeight="500" fill="var(--link-blue)" textAnchor="middle">Enqueue publish task</text>
      <text x="457.5" y="352" className={styles.diagramCode} fontSize="16" fill="var(--muted)" textAnchor="middle">claiming_worker_id = A</text>
      <path d="M1215,387 L710,387" fill="none" stroke="var(--link-blue)" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#worker-sequence-blue)"/>
      <text x="962.5" y="378" fontSize="18" fontWeight="500" fill="var(--link-blue)" textAnchor="middle">Claim publish task</text>
      <path d="M1215,434 L710,434" fill="none" stroke="var(--link-blue)" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#worker-sequence-blue)"/>
      <text x="962.5" y="425" fontSize="18" fontWeight="500" fill="var(--link-blue)" textAnchor="middle">Transfer raw-post lease A to B</text>
      <text x="962.5" y="457" fontSize="16" fill="var(--muted)" textAnchor="middle">Check current owner</text>
      <path d="M1215,497 L710,497" fill="none" stroke="var(--link-blue)" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#worker-sequence-blue)"/>
      <text x="962.5" y="488" fontSize="18" fontWeight="500" fill="var(--link-blue)" textAnchor="middle">Persist opportunity</text>
      <text x="962.5" y="520" fontSize="16" fill="var(--muted)" textAnchor="middle">Verify owner B before write</text>
      <path d="M30,565 L1390,565" fill="none" stroke="var(--line)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="30" y="594" fontSize="18" fontWeight="600" fill="var(--ink)">Failure handling</text>
      <text x="184" y="594" fontSize="18" fill="var(--muted)">Expired leases are recovered for retry. A worker that loses ownership cannot publish.</text>
    </svg>
  );
}
