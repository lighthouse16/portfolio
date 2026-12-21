# Baggage Recovery Copilot

An AI-assisted operations platform that helps airline ground teams identify at-risk baggage transfers and decide which cases require immediate intervention.

- **Context:** Cathay Hackathon 2026 · Team project · Applied AI & Backend Engineering
- **Prototype demo:** https://cathay.haidangtrih.me/#transfer-control (Static demo · Synthetic data)
- **Case study:** https://haidangtrih.me/projects/baggage-recovery-copilot/
- **Android release:** https://github.com/lighthouse16/polyaero-cathay-smarttag/releases/tag/v1.0.0

## Results
- **Top 5.4%** Student Track finalist (36 of 666 student teams selected)

## Product
Prototype environment using synthetic operational data.

- **The problem:** When connecting flights are delayed, ground teams need to quickly identify which bags may miss their connection, understand the available evidence and prioritise recovery actions.
- **The solution:** Our team built a flight-first operations workspace that combines baggage status, connection deadlines and risk assessments. An AI Copilot helps staff investigate exceptions and evaluate recovery options within the same workflow.

## Engineering decisions
My work focused on the AI Copilot, staff-side backend services and mobile application delivery (including the React Native passenger app published as an Android APK).

- **Ground AI in operational evidence:** Integrated a streaming AI assistant with flight schedules, baggage status, intervention deadlines and the team's ML risk assessments. Staff can investigate why a transfer is at risk and review potential recovery actions.
  - Evidence: [Copilot implementation](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts) · [Streaming API](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/app/api/v1/copilot/chat/route.ts)
- **Control what AI can access:** Built a validated operational context that excludes passenger names, booking references and seat numbers. The assistant is instructed to identify missing information rather than invent operational facts, while recovery decisions remain with staff.
  - Evidence: [Context validation](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts) · [Copilot regression tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/copilot.test.tsx)
- **Keep operational data reliable:** Implemented backend adapters and server-side caching for flight and baggage data. Handled stale assessments, cancelled flights, concurrent reads and explicit refreshes to prevent outdated information from being presented as current.
  - Evidence: [Transfer adapter](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/liveTransferAdapter.ts) · [Read cache](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/readCache.ts) · [Adapter tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/live-transfer-adapter.test.ts) · [Cache tests](https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/read-cache.test.ts)

## Architecture
The staff operations portal communicates with the Next.js Operations & AI API, which retrieves operational data from the shared FastAPI backend and sends only validated context to the external LLM provider. The React Native passenger app connects directly to the shared backend, which runs the team's ML risk model and persists flight, baggage and risk records in PostgreSQL.

The team's ML model estimates transfer risk. The Copilot uses validated flight and baggage information to explain operational exceptions and support staff decisions. Integrated prototype architecture; the standalone public preview runs on synthetic snapshot data.

## Tech Stack
TypeScript, Next.js, React Native, Expo, FastAPI, PostgreSQL.
