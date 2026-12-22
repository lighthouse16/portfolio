# Baggage Recovery Copilot

An AI-assisted operations platform that helps airline ground teams identify at-risk baggage transfers and decide which cases require immediate intervention.

- **Context:** Cathay Hackathon 2026 · Team project · Applied AI & Backend Engineering
- **GitHub repository:** https://github.com/lighthouse16/polyaero-cathay-smarttag
- **Live website:** https://cathay.haidangtrih.me/
- **Case study:** https://haidangtrih.me/projects/baggage-recovery-copilot/

## Results
- **99.5%** Smaller AI context (`2.43 MB → 13.3 KB`)
- **100 → 1** Coalesced reads (`Concurrent requests for the same data`)
- **Top 5.4%** Cathay Hackathon (`Student Track finalist`)
- [Simulated workload benchmark · Methodology](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/docs/ENGINEERING_BENCHMARKS.md)

## Product
Prototype environment using synthetic operational data.

- **Gallery views:** AI Copilot (default), Transfer Control, NFC Sync, SmartTag Ready.
- **The problem:** When connecting flights are delayed, ground teams need to quickly identify which bags may miss their connection, understand the available evidence and prioritise recovery actions.
- **The solution:** Our team built a flight-first operations workspace that combines baggage status, connection deadlines and risk assessments. An AI Copilot helps staff investigate exceptions and evaluate recovery options within the same workflow.

## Engineering decisions
I built the AI Copilot and staff-side backend services, and contributed to the React Native passenger app. The ML risk model and data collection were built by teammates.

- **Context-efficient AI:** Aggregated flight conditions and prioritized at-risk baggage to give the Copilot relevant operational context instead of the entire dataset.
  - Evidence: [Copilot implementation](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts) · [Benchmark methodology](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/docs/ENGINEERING_BENCHMARKS.md)
- **Privacy-aware decision support:** Grounded AI responses in validated operational data while keeping sensitive passenger information outside the model's context.
  - Evidence: [Context validation](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts) · [Copilot tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/copilot.test.tsx)
- **Efficient concurrent data access:** Implemented request coalescing and server-side caching to avoid redundant backend calls during concurrent requests.
  - Evidence: [Read cache](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/readCache.ts) · [Cache tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/read-cache.test.ts)

## Architecture
The ML model identifies risky transfers, while the Copilot interprets a compact, sanitized operational snapshot to support staff decisions.

## Tech Stack
TypeScript, Next.js, React Native, Expo, FastAPI, PostgreSQL.
