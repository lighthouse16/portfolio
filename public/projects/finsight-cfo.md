# FinSight CFO

A financial decision-support workspace that helps Hong Kong SMEs assess funding readiness and understand the risks behind their financial position.

- **Context:** BOCHK Challenge 2026 · Team project · Financial Risk & Applied AI
- **Source:** https://github.com/lighthouse16/finsight-cfo
- **Case study:** https://haidangtrih.me/projects/finsight-cfo/
- **Benchmarks:** https://github.com/lighthouse16/finsight-cfo/blob/main/docs/ENGINEERING_BENCHMARKS.md

## Results
- **198 valuation scenarios evaluated** (WACC 3–20% × terminal growth 0–10%, 1pp increments)
- **162 / 162 valid scenarios matched** independent 50-digit `Decimal` reference within `HK$0.01` (max error `HK$0.0000003806`)
- **36 / 36 invalid scenarios suppressed** (`WACC <= g` returned `None` EV, equity value and Gordon-growth terminal value)
- **5 / 5 accounting faults caught** (baseline `scheduled_principal = HK$1M`, `bank_review_ready`, score `74` → all 5 perturbations downgraded to `not_ready`)
- Numerical correctness and rule-enforcement validation against the demo snapshot — not predictive valuation accuracy, calibrated credit-approval scoring or production traffic.
- Secondary team release QA: 664 backend tests passed (local mode); 662 passed, 2 skipped (database mode). [QA release report](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/QA_RELEASE_REPORT.md)

## Product
Local demo environment using synthetic financial records (Novus Retail Solutions Ltd).

- **Gallery views:** Credit Readiness (default), AI CFO.
- **The problem:** SMEs seeking financing need to understand their repayment capacity, financial risks and the evidence supporting their funding applications.
- **The solution:** Our team built a financial intelligence workspace that turns company financial records into financial diagnostics, credit-readiness assessments and AI-assisted advisory.

## Engineering decisions
My work focused on rule-based credit scoring, financial risk hardening, AI CFO retrieval and reliable backend services. The valuation foundation includes teammate contributions.

- **Enforce accounting integrity before readiness:** Fault injection across 5 single-field perturbations (`equity +100k`, `long_term_debt +20M`, `inventory +100k`, `ppe_net +100k`, `net_change_cash +100k`) triggered each respective integrity check and downgraded funding readiness from `bank_review_ready` to `not_ready`.
  - Evidence: [Credit scorecard](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/credit_scoring_engine.py) · [Integrity checks](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/integrity_checks.py) · [Rule traceability](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/FINANCE_RULE_TRACEABILITY.md)
- **Validate DCF boundaries numerically:** Verified the team's DCF valuation engine across 198 scenarios against an independent 50-digit `Decimal` reference (`162/162` within `HK$0.01`, `36/36` `WACC <= g` suppressed).
  - Evidence: [Valuation engine](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/valuation_engine.py) · [Benchmark script](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/scripts/run_engineering_benchmarks.py)
- **Ground AI in financial evidence:** Implemented workspace-filtered BM25 retrieval over existing indexed document chunks alongside computed financial context, with source references and deterministic template fallback.
  - Evidence: [BM25 retrieval](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/data_room/document_index.py) · [AI advisory](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/ai_provider.py) · [Retrieval tests](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/tests/test_document_index.py)
- **Preserve analysis and report state:** Implemented repository-backed persistence for analysis runs, reports and audit events, plus a report-generation job lifecycle with progress tracking, retry limits and explicit failure states.
  - Evidence: [Database smoke test](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_product_smoke_flow.py) · [QA release report](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/QA_RELEASE_REPORT.md)

## Architecture
Financial calculations and rule-based credit scoring remain deterministic, while the AI CFO interprets computed financial context and retrieved document chunks to support human review.

## Tech Stack
Python, FastAPI, SQLAlchemy, BM25, React, TypeScript.
