# AppLynk

A full-stack platform that turns scattered academic and career announcements into a searchable, up-to-date opportunity catalogue for students in Vietnam.

- **Role:** Independent product · Full-stack, Data & Applied AI Engineering · 2026
- **Live website:** https://applynk.io.vn/en
- **Case study:** https://haidangtrih.me/projects/applynk/

## Results
- **5,052** Raw announcements ingested (Ingestion: 5 Aug – 20 Dec 2026)
- **331** Unique visitors (PostHog: 29 Oct – 20 Dec 2026)
- **48** Outbound application clicks
- **256** live listings as of 20 Dec 2026

## Architecture & Engineering
- **Reliable data pipelines:** Exact and near-duplicate detection, PostgreSQL-backed workers, recoverable task leases, retries, and deadline-aware retention.
- **AI output quality:** Structured extraction with custom grounding checks against original announcements and confidence-gated publishing.
- **AI operations:** Server-side model gateway tracking tokens and latency, rate-limit handling, provider fallback, and admin monitoring.
- **Tech stack:** Python, FastAPI, PostgreSQL, pgvector, Next.js, TypeScript, GitHub Actions.
