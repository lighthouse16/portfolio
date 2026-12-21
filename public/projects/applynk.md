# AppLynk

A live platform that turns scattered posts about scholarships, internships and competitions into a searchable, up-to-date opportunity catalogue for students in Vietnam.

- **Role:** Independent full-stack product · Data & Applied AI Engineering · 2026
- **Live website:** https://applynk.io.vn/en
- **Case study:** https://haidangtrih.me/projects/applynk/

## Results
- **5,052** Raw posts ingested (5 Aug – 20 Dec 2026)
- **256** Live listings (20 Dec 2026)
- **331** Unique visitors (29 Oct – 20 Dec 2026)
- **40** Visitors who clicked Apply (29 Oct – 20 Dec 2026; 48 total outbound clicks)

Ingestion and listing figures are from Supabase. Usage figures are from PostHog.

## Engineering decisions
I built and operate the catalogue, ingestion pipeline and admin tools.

- **Reliable data pipelines:** Built a PostgreSQL-backed ingestion pipeline with duplicate detection and automatic job recovery to keep listings up to date.
- **AI output validation:** Designed structured extraction and source verification, routing uncertain results for manual review before publication.
- **AI cost and reliability:** Implemented model fallback, rate-limit handling and an admin dashboard for monitoring token usage, latency and model costs.
- **Tech stack:** Python, FastAPI, PostgreSQL, pgvector, Next.js, TypeScript, GitHub Actions.
