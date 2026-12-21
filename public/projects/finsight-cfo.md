# FinSight CFO

A financial decision-support workspace that helps Hong Kong SMEs assess funding readiness and understand the risks behind their financial position.

- **Context:** BOCHK Challenge 2026 · Team project · Financial Risk & Applied AI
- **Source:** https://github.com/lighthouse16/finsight-cfo
- **Case study:** https://haidangtrih.me/projects/finsight-cfo/

## Results
- **664 backend tests passed** (Team release QA · Local mode)
- Database mode: 662 passed, 2 skipped. Ready for limited public beta, not formal bank-production underwriting.
- Evidence: [QA release report](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/QA_RELEASE_REPORT.md)

## Product
- **The problem:** SMEs seeking financing need to understand their repayment capacity, financial risks and the evidence supporting their funding applications.
- **The solution:** Our team built a financial intelligence workspace that turns company financial records into financial diagnostics, credit-readiness assessments and AI-assisted advisory.

## Engineering decisions
My work focused on credit-risk scoring, AI advisory and reliable backend services.

- **Make credit readiness explainable:** Built a seven-factor, rule-based credit scorecard covering liquidity, leverage, repayment capacity and other financial risks. Accounting inconsistencies and weak debt-service coverage constrain the readiness classification independently of the composite score. It supports review rather than serving as a calibrated PD model or credit-approval decision.
  - Evidence: [Credit scorecard](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/credit_scoring_engine.py)
- **Ground AI in financial evidence:** Implemented workspace-filtered BM25 retrieval over existing indexed document chunks alongside computed financial context. The AI CFO returns explanations with source references and uses deterministic templates when the configured model provider fails.
  - Evidence: [BM25 retrieval](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/data_room/document_index.py) · [AI advisory](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/ai_provider.py) · [Retrieval tests](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/tests/test_document_index.py)
- **Preserve analysis and report state:** Implemented repository-backed persistence for analysis runs, reports and audit events, and developed a report-generation job lifecycle with progress tracking, retry limits and explicit failure states. Validated the workflow through database-backed integration tests.
  - Evidence: [Database smoke test](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_product_smoke_flow.py)

## Architecture
Financial calculations and rule-based credit scoring remain deterministic, while the AI CFO interprets computed financial context and retrieved document chunks to support human review.

## Tech Stack
Python, FastAPI, SQLAlchemy, BM25, React, TypeScript.
