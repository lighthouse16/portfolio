import styles from "@/app/projects/applynk/AppLynk.module.css";

const FOCAL_FILL = "color-mix(in srgb, var(--link-blue) 5%, var(--white))";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1200 396"
      role="img"
      aria-labelledby="finsight-arch-title finsight-arch-desc"
    >
      <title id="finsight-arch-title">FinSight CFO — financial decision-support architecture</title>
      <desc id="finsight-arch-desc">
        The financial snapshot feeds the finance engine. The rule-based credit scorecard produces funding-readiness
        results from computed financial measures, using seven weighted factors and hard constraints. The finance
        engine separately provides financial context to AI CFO. Existing document chunks are retrieved by a
        workspace-filtered BM25 index; matching evidence is supplied to AI CFO, which uses a configured language
        model or deterministic template fallback, producing answers and source references.
      </desc>
      <defs>
        <marker id="finsight-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
        <marker id="finsight-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fontFamily="var(--font-mono)" fontSize="11" fontWeight="500" letterSpacing="0.08em" fill="var(--muted)">
          <text x="28" y="36">WORKSPACE DATA</text>
          <text x="316" y="36">BACKEND · FASTAPI</text>
          <text x="920" y="36">WORKSPACE INTERFACE</text>
        </g>
        <g stroke="var(--line)" strokeWidth="1">
          <path d="M28 48H264" />
          <path d="M316 48H868" />
          <path d="M920 48H1172" />
        </g>

        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2">
          <path d="M268 120H312" stroke="var(--muted)" markerEnd="url(#finsight-arrow-gray)" />
          <path d="M568 120H612" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M872 120H916" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M268 312H312" stroke="var(--muted)" markerEnd="url(#finsight-arrow-gray)" />
          <path d="M568 312H612" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M872 312H916" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M440 176V220H744V256" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
        </g>
        <text x="592" y="208" fontFamily="var(--font-mono)" fontSize="11" fontWeight="500" textAnchor="middle" fill="var(--link-blue)">
          computed financial context
        </text>

        {/* Neutral nodes */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="28" y="68" width="236" height="104" rx="8" />
          <rect x="316" y="68" width="248" height="104" rx="8" />
          <rect x="28" y="260" width="236" height="104" rx="8" />
          <rect x="316" y="260" width="248" height="104" rx="8" />
          <rect x="920" y="68" width="252" height="104" rx="8" />
          <rect x="920" y="260" width="252" height="104" rx="8" />
        </g>
        {/* Focal engineering contributions */}
        <g fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2">
          <rect x="616" y="68" width="252" height="104" rx="8" />
          <rect x="616" y="260" width="252" height="104" rx="8" />
        </g>

        <g fill="var(--ink)" fontSize="18" fontWeight="600">
          <text x="48" y="102">Financial snapshot</text>
          <text x="336" y="102">Financial analysis</text>
          <text x="636" y="102">Credit scorecard</text>
          <text x="940" y="102">Funding readiness</text>
          <text x="48" y="294">Document index</text>
          <text x="336" y="294">BM25 retrieval</text>
          <text x="636" y="294">AI CFO advisory</text>
          <text x="940" y="294">Advisory answer</text>
        </g>
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11.5">
          <text x="48" y="128">Financial statements</text>
          <text x="48" y="148">Debt · receivables</text>
          <text x="336" y="128">Ratios · projections</text>
          <text x="336" y="148">DCF valuation</text>
          <text x="636" y="128" fill="var(--link-blue)">7 weighted factors</text>
          <text x="636" y="148">Hard constraints</text>
          <text x="940" y="128">Score · risk tier</text>
          <text x="940" y="148">Risk drivers</text>
          <text x="48" y="320">Existing text chunks</text>
          <text x="48" y="340">Local JSON index</text>
          <text x="336" y="320">Workspace filter</text>
          <text x="336" y="340">Top 5 matching chunks</text>
          <text x="636" y="320" fill="var(--link-blue)">LLM / template fallback</text>
          <text x="636" y="340">Response guardrails</text>
          <text x="940" y="320">Grounded explanation</text>
          <text x="940" y="340">Source references</text>
        </g>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 380 584"
      role="img"
      aria-labelledby="finsight-arch-mobile-title finsight-arch-mobile-desc"
    >
      <title id="finsight-arch-mobile-title">FinSight CFO — financial decision-support architecture, mobile</title>
      <desc id="finsight-arch-mobile-desc">
        The financial snapshot feeds the finance engine. The rule-based credit scorecard produces funding-readiness
        results from computed financial measures, using seven weighted factors and hard constraints. The finance
        engine separately provides financial context to AI CFO. Existing document chunks are retrieved by a
        workspace-filtered BM25 index; matching evidence is supplied to AI CFO, which uses a configured language
        model or deterministic template fallback, producing answers and source references.
      </desc>
      <defs>
        <marker id="finsight-m-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
        <marker id="finsight-m-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2">
          <path d="M96 108V152" stroke="var(--muted)" markerEnd="url(#finsight-m-arrow-gray)" />
          <path d="M284 108V152" stroke="var(--muted)" markerEnd="url(#finsight-m-arrow-gray)" />
          <path d="M96 252V324" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M284 252V324" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M136 252V292H244V324" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M96 428V472" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M284 428V472" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
        </g>
        <text x="190" y="280" fontFamily="var(--font-mono)" fontSize="10" fontWeight="500" textAnchor="middle" fill="var(--link-blue)">
          financial context
        </text>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="16" y="20" width="160" height="84" rx="8" />
          <rect x="204" y="20" width="160" height="84" rx="8" />
          <rect x="16" y="156" width="160" height="92" rx="8" />
          <rect x="204" y="156" width="160" height="92" rx="8" />
          <rect x="16" y="476" width="160" height="88" rx="8" />
          <rect x="204" y="476" width="160" height="88" rx="8" />
        </g>
        <g fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2">
          <rect x="16" y="328" width="160" height="96" rx="8" />
          <rect x="204" y="328" width="160" height="96" rx="8" />
        </g>

        <g textAnchor="middle" fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="96" y="48">Financial snapshot</text>
          <text x="284" y="48">Document index</text>
          <text x="96" y="184">Financial analysis</text>
          <text x="284" y="184">BM25 retrieval</text>
          <text x="96" y="356">Credit scorecard</text>
          <text x="284" y="356">AI CFO advisory</text>
          <text x="96" y="504">Funding readiness</text>
          <text x="284" y="504">Advisory answer</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
          <text x="96" y="70">Statements</text>
          <text x="96" y="86">Debt · receivables</text>
          <text x="284" y="70">Text chunks</text>
          <text x="284" y="86">Local JSON index</text>
          <text x="96" y="206">Ratios · projections</text>
          <text x="96" y="222">DCF valuation</text>
          <text x="284" y="206">Workspace filter</text>
          <text x="284" y="222">Top 5 chunks</text>
          <text x="96" y="380" fill="var(--link-blue)">7 weighted factors</text>
          <text x="96" y="396">Hard constraints</text>
          <text x="284" y="380" fill="var(--link-blue)">LLM / fallback</text>
          <text x="284" y="396">Guardrails</text>
          <text x="96" y="528">Score · risk tier</text>
          <text x="96" y="544">Risk drivers</text>
          <text x="284" y="528">Grounded answer</text>
          <text x="284" y="544">Source refs</text>
        </g>
      </g>
    </svg>
  );
}

export default function FinSightArchitectureDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-label="FinSight CFO system architecture">
      <div className={styles.diagramViewport} role="region" aria-label="FinSight CFO system architecture" tabIndex={0}>
        <DesktopDiagram />
        <MobileDiagram />
      </div>
    </figure>
  );
}
