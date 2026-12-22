# FinSight CFO

A financial decision-support workspace that helps Hong Kong SMEs assess funding readiness and understand the risks behind their financial position.

- **Context:** BOCHK Challenge 2026 · Team project · Financial Risk & Applied AI
- **Source:** https://github.com/lighthouse16/finsight-cfo
- **Case study:** https://haidangtrih.me/projects/finsight-cfo/

## Results
- **198** Valuation scenarios validated — 162 valid calculations matched the numerical reference within HK$0.01; 36 invalid scenarios rejected.
- **5/5** Accounting errors detected — Funding readiness correctly restricted.

### Financial integrity before funding readiness
- **Consistent financial records:** Score 74 · Ready for bank review
- **Balance sheet inconsistency:** Score 70 · Not ready

*Illustrative scenario from the financial validation benchmark.*

- [Validation benchmark · Methodology](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/ENGINEERING_BENCHMARKS.md)

## Product
Local demo environment using synthetic financial records (Novus Retail Solutions Ltd).

- **Gallery views:** Credit Readiness (default), AI CFO.
- **The problem:** SMEs seeking financing need to understand their repayment capacity, financial risks and the evidence supporting their funding applications.
- **The solution:** Our team built a financial intelligence workspace that turns company financial records into financial diagnostics, credit-readiness assessments and AI-assisted advisory.

## Engineering decisions
My work focused on rule-based credit scoring, financial risk hardening, AI CFO retrieval and reliable backend services. The valuation foundation includes teammate contributions.

- **Accounting integrity before credit scoring:** Financial inconsistencies can make a favorable composite score misleading. Hard integrity constraints override the rule-based scorecard and restrict funding readiness until records reconcile.
  - Evidence: [Credit scorecard](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/credit_scoring_engine.py) · [Integrity checks](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/integrity_checks.py) · [Rule traceability](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/FINANCE_RULE_TRACEABILITY.md)
- **Safe DCF valuation boundaries:** Discounted cash flow formulas become invalid when discount rates fall below perpetual growth. Validation guards suppress unstable outputs and verify calculations against an independent reference.
  - Evidence: [Valuation engine](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/valuation_engine.py) · [Benchmark script](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/scripts/run_engineering_benchmarks.py)
- **Evidence-grounded AI advisory:** Generic model responses risk hallucinating financial claims. Workspace-scoped document retrieval combines computed metrics with source references and deterministic template fallbacks.
  - Evidence: [BM25 retrieval](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/data_room/document_index.py) · [AI advisory](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/ai_provider.py) · [Retrieval tests](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/tests/test_document_index.py)
- **Reliable analysis and report persistence:** Long-running financial analyses and generated reports need recoverable state. Repository-backed persistence tracks runs, audit events and report job lifecycles with explicit retry and failure states.
  - Evidence: [Database smoke test](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_product_smoke_flow.py) · [QA release report](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/QA_RELEASE_REPORT.md)

## Architecture
Financial calculations and rule-based credit scoring remain deterministic, while the AI CFO interprets computed financial context and retrieved document chunks to support human review.

## Tech Stack
Python, FastAPI, SQLAlchemy, BM25, React, TypeScript.
