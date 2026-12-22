# Baggage Recovery Copilot

An AI-assisted operations platform that helps airline ground teams identify at-risk baggage transfers and decide which cases require immediate intervention.

- **Context:** Cathay Hackathon 2026 · Team project · Applied AI & Backend Engineering
- **GitHub repository:** https://github.com/lighthouse16/polyaero-cathay-smarttag
- **Case study:** https://haidangtrih.me/projects/baggage-recovery-copilot/
- **Benchmarks:** https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/docs/ENGINEERING_BENCHMARKS.md

## Results
- **99.5% smaller serialized AI context** (`2,428,520 B → 13,323 B` UTF-8 JSON; `99.45%` exact)
- **1 of 100 upstream fetch under burst** (100 concurrent reads for the same cache key coalesced into 1 loader execution)
- **Top 5.4% Student Track finalist** (36 of 666 student teams selected)
- Offline benchmark against the deterministic synthetic snapshot (anchor `2026-12-13T05:15:32Z`) — not measured token savings, API cost reduction or production traffic.

## Product
Prototype environment using synthetic operational data.

- **Gallery views:** AI Copilot (default), Transfer Control, NFC Sync, SmartTag Ready.
- **The problem:** When connecting flights are delayed, ground teams need to quickly identify which bags may miss their connection, understand the available evidence and prioritise recovery actions.
- **The solution:** Our team built a flight-first operations workspace that combines baggage status, connection deadlines and risk assessments. An AI Copilot helps staff investigate exceptions and evaluate recovery options within the same workflow.

## Engineering decisions
I built the AI Copilot and staff-side backend services, and contributed to the React Native passenger app. The ML risk model and data collection were built by teammates.

- **Shrink and ground AI context:** Summarized 1,000 synthetic baggage records into 7 flight summaries and 24 priority bag records alongside intervention deadlines and the team's ML risk assessments (`2,428,520 B → 13,323 B` UTF-8 JSON, `99.45%` smaller).
  - Evidence: [Copilot implementation](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts) · [Synthetic snapshot](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/staticDemoData.ts) · [Benchmark test](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/engineering-benchmarks.test.ts) · [Streaming API](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/app/api/v1/copilot/chat/route.ts)
- **Control what AI can access:** Built a validated operational context that excludes passenger names, booking references and seat numbers. The assistant is instructed to identify missing information rather than invent operational facts, while recovery decisions remain with staff.
  - Evidence: [Context validation](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts) · [Copilot regression tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/copilot.test.tsx)
- **Coalesce burst reads and keep data reliable:** Implemented backend adapters and an in-process read cache with in-flight promise deduplication. In a deterministic benchmark, 100 concurrent reads sharing one cache key triggered 1 upstream loader execution. Also handled stale assessments, cancelled flights and explicit refreshes.
  - Evidence: [Read cache](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/readCache.ts) · [Cache tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/read-cache.test.ts) · [Transfer adapter](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/liveTransferAdapter.ts) · [Adapter tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/live-transfer-adapter.test.ts)

## Architecture
The ML model identifies risky transfers, while the Copilot interprets a compact, sanitized operational snapshot to support staff decisions.

## Tech Stack
TypeScript, Next.js, React Native, Expo, FastAPI, PostgreSQL.
