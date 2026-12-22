# FinSight CFO

Financial intelligence and AI-assisted funding readiness for SMEs.

BOCHK Challenge 2026 · Team project

[View source](https://github.com/lighthouse16/finsight-cfo) · [Case study](https://haidangtrih.me/projects/finsight-cfo/)

Python, FastAPI, SQLAlchemy, BM25, React, TypeScript.

## Product

Product demo using synthetic company financial records.

**The problem.** SMEs preparing for financing need to understand their financial position, repayment capacity and risks before speaking to lenders.

**The solution.** Our team built a workspace that turns company financial statements into credit assessments, business valuations and source-grounded financial advice.

- [Credit Readiness](https://haidangtrih.me/projects/finsight-cfo/screenshots/credit-readiness.png) — credit scorecard, risk drivers and funding readiness.
- [AI CFO](https://haidangtrih.me/projects/finsight-cfo/screenshots/ai-cfo.png) — financial advice with source references.

## Engineering & validation

My contributions covered credit scoring, benchmark validation, AI CFO retrieval and backend persistence. The valuation engine was developed by the team.

### Financial risk controls

Accounting integrity checks override the credit score when financial records are inconsistent. All five accounting errors injected into the demo records correctly restricted funding readiness.

Evidence: [Credit scorecard](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/credit_scoring_engine.py) · [Integrity checks](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/integrity_checks.py) · [Validation benchmark](https://github.com/lighthouse16/finsight-cfo/blob/main/docs/ENGINEERING_BENCHMARKS.md)

### Reliable valuation

I validated the team's discounted cash flow (DCF) engine against an independent numerical reference. Across 198 demo scenarios, valid calculations matched within HK$0.01 and 36 invalid scenarios were correctly rejected when the discount rate was at or below terminal growth.

Evidence: [Valuation engine](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/valuation_engine.py) · [Benchmark script](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/scripts/run_engineering_benchmarks.py)

### Evidence-grounded AI

I combined computed financial metrics with workspace-scoped BM25 document retrieval to support traceable AI-generated advice, with source references and a deterministic fallback.

Evidence: [BM25 retrieval](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/data_room/document_index.py) · [AI advisory](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/ai_provider.py) · [Retrieval tests](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/tests/test_document_index.py)

### Backend reliability

I added persistent analysis and report state, along with a report job lifecycle that records failures and supports controlled retries.

Evidence: [Analysis persistence test](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_analysis_run_runtime_persistence.py) · [Report job test](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_report_generation_job_service.py) · [Retry tests](https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_job_service.py)

## Architecture

The finance engine computes valuations and credit-readiness inputs. AI CFO uses calculated financial context and retrieved document excerpts to support human review.

[System architecture diagram](https://haidangtrih.me/projects/finsight-cfo/#architecture)
