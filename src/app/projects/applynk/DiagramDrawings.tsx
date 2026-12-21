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

function PipelineNode({ x, y, width, title, lines }: {
  x: number;
  y: number;
  width: number;
  title: string;
  lines: string[];
}) {
  const center = x + width / 2;
  const twoLines = lines.length > 1;

  return (
    <g>
      <rect x={x} y={y} width={width} height="86" rx="8" fill="var(--white)" stroke="var(--line)" strokeWidth="1.5" />
      <text x={center} y={y + (twoLines ? 31 : 35)} fontSize="20" fontWeight="600" fill="var(--ink)" textAnchor="middle">{title}</text>
      {twoLines ? (
        <text x={center} y={y + 53} fontSize="15.5" fill="var(--muted)" textAnchor="middle">
          <tspan x={center} dy="0">{lines[0]}</tspan>
          <tspan x={center} dy="19">{lines[1]}</tspan>
        </text>
      ) : (
        <text x={center} y={y + 59} fontSize="15.5" fill="var(--muted)" textAnchor="middle">{lines[0]}</text>
      )}
    </g>
  );
}

export function AnnouncementPipeline() {
  return (
    <svg viewBox="0 0 1200 356" role="img" aria-labelledby="announcement-pipeline-title announcement-pipeline-desc">
      <title id="announcement-pipeline-title">Announcement processing pipeline</title>
      <desc id="announcement-pipeline-desc">Announcements flow horizontally from Collect through Deduplicate, AI extraction, and Quality checks. Quality checks route valid listings to Publish listing, uncertain candidates above to Manual review, and invalid records below to Reject.</desc>
      <defs>
        <marker id="pipeline-blue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--link-blue)" />
        </marker>
        <marker id="pipeline-gray" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0 0 L7 3.5 L0 7 Z" fill="var(--muted)" />
        </marker>
      </defs>

      {/* Orthogonal branches to alternative outcomes (drawn first so main blue line stays crisp). */}
      <g fill="none" stroke="var(--muted)" strokeWidth="1.6" markerEnd="url(#pipeline-gray)">
        <path d="M938 170 V63 H966" />
        <path d="M938 170 V277 H966" />
      </g>

      {/* Primary horizontal processing flow. */}
      <g fill="none" stroke="var(--link-blue)" strokeWidth="2" markerEnd="url(#pipeline-blue)">
        <path d="M194 170 H230" />
        <path d="M414 170 H450" />
        <path d="M660 170 H696" />
        <path d="M910 170 H966" />
      </g>

      <PipelineNode x={24} y={127} width={170} title="Collect" lines={["Web & social posts"]} />
      <PipelineNode x={230} y={127} width={184} title="Deduplicate" lines={["Exact & near matches"]} />
      <PipelineNode x={450} y={127} width={210} title="AI extraction" lines={["Deadline, eligibility,", "application link"]} />
      <PipelineNode x={696} y={127} width={214} title="Quality checks" lines={["Verify source facts,", "confidence scoring"]} />

      {/* Three vertically aligned outcomes on the right (Publish listing in the middle). */}
      <PipelineNode x={966} y={20} width={210} title="Manual review" lines={["Uncertain candidates"]} />
      <PipelineNode x={966} y={127} width={210} title="Publish listing" lines={["Searchable catalogue"]} />
      <PipelineNode x={966} y={234} width={210} title="Reject" lines={["Invalid records"]} />

      <g fontSize="16" fill="var(--muted)">
        <path d="M24 336 H60" fill="none" stroke="var(--link-blue)" strokeWidth="2" markerEnd="url(#pipeline-blue)" />
        <text x="72" y="341">Primary processing flow</text>
        <path d="M276 336 H312" fill="none" stroke="var(--muted)" strokeWidth="1.6" markerEnd="url(#pipeline-gray)" />
        <text x="324" y="341">Alternative outcomes</text>
      </g>
    </svg>
  );
}
