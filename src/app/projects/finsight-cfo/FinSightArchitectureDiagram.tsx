import styles from "@/app/projects/applynk/AppLynk.module.css";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1200 405"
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
        <marker
          id="finsight-arrow-blue"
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
          id="finsight-arrow-gray"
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
        width="1198.5"
        height="403.5"
        rx="14"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      <g fontFamily="var(--font-google)">
        <g fontSize="15" fontWeight="500" fill="var(--muted)">
          <text x="28" y="39">Workspace data</text>
          <text x="316" y="39">Backend · FastAPI</text>
          <text x="920" y="39">Workspace interface</text>
        </g>
        <g stroke="var(--line)" strokeWidth="1">
          <path d="M28 53H264" />
          <path d="M316 53H868" />
          <path d="M920 53H1172" />
        </g>

        {/* Directed data flows, not service deployment or network connections. */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <path d="M272 124H308" stroke="var(--muted)" markerEnd="url(#finsight-arrow-gray)" />
          <path d="M572 124H608" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M876 124H912" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M272 316H308" stroke="var(--muted)" markerEnd="url(#finsight-arrow-gray)" />
          <path d="M572 316H608" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M876 316H912" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
          <path d="M440 184V224H742V256" stroke="var(--link-blue)" markerEnd="url(#finsight-arrow-blue)" />
        </g>
        <text x="591" y="212" fontSize="15" fontWeight="500" textAnchor="middle" fill="var(--link-blue)">
          Computed financial context
        </text>

        {/* Data and deterministic finance engine */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4">
          <rect x="28" y="72" width="236" height="104" rx="8" />
          <rect x="316" y="72" width="248" height="104" rx="8" />
          <rect x="28" y="264" width="236" height="104" rx="8" />
          <rect x="316" y="264" width="248" height="104" rx="8" />
          <rect x="920" y="72" width="252" height="104" rx="8" />
          <rect x="920" y="264" width="252" height="104" rx="8" />
        </g>

        {/* Selected engineering contributions */}
        <g fill="var(--white)" stroke="var(--link-blue)" strokeWidth="1.8">
          <rect x="616" y="72" width="252" height="104" rx="8" />
          <rect x="616" y="264" width="252" height="104" rx="8" />
        </g>

        <g fill="var(--ink)" fontSize="20" fontWeight="600">
          <text x="48" y="106">Financial snapshot</text>
          <text x="336" y="106">Financial analysis</text>
          <text x="636" y="106">Credit scorecard</text>
          <text x="940" y="106">Funding readiness</text>
          <text x="48" y="298">Document index</text>
          <text x="336" y="298">BM25 retrieval</text>
          <text x="636" y="298">AI CFO advisory</text>
          <text x="940" y="298">Advisory answer</text>
        </g>
        <g fill="var(--muted)" fontSize="15.5">
          <text x="48" y="132">Financial statements</text>
          <text x="48" y="153">Debt · receivables</text>
          <text x="336" y="132">Ratios · projections</text>
          <text x="336" y="153">DCF valuation</text>
          <text x="636" y="132">7 weighted factors</text>
          <text x="636" y="153">Hard constraints</text>
          <text x="940" y="132">Score · risk tier</text>
          <text x="940" y="153">Risk drivers · constraints</text>
          <text x="48" y="324">Existing text chunks</text>
          <text x="48" y="345">Local JSON index</text>
          <text x="336" y="324">Workspace filter</text>
          <text x="336" y="345">Top 5 matching chunks</text>
          <text x="636" y="324">External LLM / fallback</text>
          <text x="636" y="345">Response guardrails</text>
          <text x="940" y="324">Context-grounded answer</text>
          <text x="940" y="345">Source references</text>
        </g>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 380 596"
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
        <marker
          id="finsight-m-arrow-blue"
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
          id="finsight-m-arrow-gray"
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
        height="594.8"
        rx="12"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
          <path d="M95 115V153" stroke="var(--muted)" markerEnd="url(#finsight-m-arrow-gray)" />
          <path d="M285 115V153" stroke="var(--muted)" markerEnd="url(#finsight-m-arrow-gray)" />
          <path d="M95 259V325" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M285 259V325" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M138 259V296H242V325" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M95 435V477" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
          <path d="M285 435V477" stroke="var(--link-blue)" markerEnd="url(#finsight-m-arrow-blue)" />
        </g>
        <text x="190" y="283" fontSize="11.5" fontWeight="500" textAnchor="middle" fill="var(--link-blue)">
          Financial context
        </text>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2">
          <rect x="14" y="22" width="162" height="87" rx="7" />
          <rect x="204" y="22" width="162" height="87" rx="7" />
          <rect x="14" y="159" width="162" height="94" rx="7" />
          <rect x="204" y="159" width="162" height="94" rx="7" />
          <rect x="14" y="483" width="162" height="91" rx="7" />
          <rect x="204" y="483" width="162" height="91" rx="7" />
        </g>
        <g fill="var(--white)" stroke="var(--link-blue)" strokeWidth="1.7">
          <rect x="14" y="331" width="162" height="98" rx="7" />
          <rect x="204" y="331" width="162" height="98" rx="7" />
        </g>

        <g textAnchor="middle" fill="var(--ink)" fontSize="15.5" fontWeight="600">
          <text x="95" y="49">Financial snapshot</text>
          <text x="285" y="49">Document index</text>
          <text x="95" y="187">Financial analysis</text>
          <text x="285" y="187">BM25 retrieval</text>
          <text x="95" y="359">Credit scorecard</text>
          <text x="285" y="359">AI CFO advisory</text>
          <text x="95" y="511">Funding readiness</text>
          <text x="285" y="511">Advisory answer</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontSize="12.5">
          <text x="95" y="71">Financial statements</text>
          <text x="95" y="86">Debt · receivables</text>
          <text x="285" y="71">Existing text chunks</text>
          <text x="285" y="86">Local JSON index</text>
          <text x="95" y="209">Ratios · projections</text>
          <text x="95" y="225">DCF valuation</text>
          <text x="285" y="209">Workspace filter</text>
          <text x="285" y="225">Top 5 matching chunks</text>
          <text x="95" y="381">7 weighted factors</text>
          <text x="95" y="397">Hard constraints</text>
          <text x="285" y="381">External LLM / fallback</text>
          <text x="285" y="397">Response guardrails</text>
          <text x="95" y="533">Score · risk tier</text>
          <text x="95" y="549">Risk drivers · constraints</text>
          <text x="285" y="533">Grounded explanation</text>
          <text x="285" y="549">Source references</text>
        </g>
      </g>
    </svg>
  );
}

export default function FinSightArchitectureDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-label="FinSight CFO system architecture">
      <div
        className={styles.diagramViewport}
        role="region"
        aria-label="FinSight CFO system architecture"
        tabIndex={0}
      >
        <DesktopDiagram />
        <MobileDiagram />
      </div>
      <figcaption className={styles.diagramCaption}>
        <p>Logical data flow between deterministic financial analysis, credit scoring, BM25 retrieval, and AI CFO advisory.</p>
      </figcaption>
    </figure>
  );
}
