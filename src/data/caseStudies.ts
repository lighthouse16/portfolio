import { APPLYNK_METRICS, APPLYNK_PROJECT, BAGGAGE_PROJECT, FINSIGHT_PROJECT, AI_MMI_PROJECT, CANDYYDATE_PROJECT, type ProjectData } from "./projects";

type Entry = {
  title: string;
  detail: string;
  evidence?: { label: string; href: string };
  evidenceLinks?: { label: string; href: string }[];
};
type Screenshot = { src: string; width: number; height: number; label: string; shortLabel?: string };
type Result = { value: string; label: string; detail?: string };

export interface CaseStudyData {
  project: ProjectData;
  lead: string;
  meta: string;
  backHref?: string;
  secondaryAction?: { label: string; href: string };
  endNav?: { allHref: string; allLabel: string; nextHref: string; nextLabel: string };
  results?: { items: Result[]; dates?: string; note?: string; link?: { label: string; href: string } };
  product?: { intro?: string; screenshots?: Screenshot[]; items?: Entry[] };
  context: { heading?: string; problem: string; solution?: string; inProduct?: boolean };
  engineering: { heading: string; intro: string; items: Entry[] };
  architecture: { heading?: string; stages?: Entry[]; notes?: Entry[]; explanation?: string; branch?: string };
  stack: string[];
  links?: { label: string; href: string }[];
}

const count = (n: number) => n.toLocaleString("en-US");
const screenshot = (src: string, label: string, shortLabel?: string): Screenshot => ({ src, width: 1023, height: 682, label, shortLabel });

export const APPLYNK_CASE: CaseStudyData = {
  project: APPLYNK_PROJECT,
  lead: "A live platform that turns scattered posts about scholarships, internships and competitions into a searchable, up-to-date opportunity catalogue for students in Vietnam.",
  meta: "Independent full-stack product · Data & Applied AI Engineering · 2026",
  secondaryAction: { label: "View engineering", href: "#ownership" },
  endNav: {
    allHref: "/#projects",
    allLabel: "All projects",
    nextHref: BAGGAGE_PROJECT.href,
    nextLabel: `Next project (${BAGGAGE_PROJECT.title})`,
  },
  results: {
    items: [
      { value: count(APPLYNK_METRICS.rawAnnouncements), label: "Raw posts ingested", detail: APPLYNK_METRICS.ingestionPeriod },
      { value: count(APPLYNK_METRICS.liveListings), label: "Live listings", detail: APPLYNK_METRICS.snapshotDate },
      { value: count(APPLYNK_METRICS.pageviews), label: "Visitors", detail: APPLYNK_METRICS.reportingPeriod },
      { value: count(APPLYNK_METRICS.applyVisitors), label: "Visitors who clicked Apply", detail: APPLYNK_METRICS.reportingPeriod },
    ],
    dates: "Ingestion and listing figures are from Supabase. Usage figures are from PostHog.",
  },
  product: {
    screenshots: [
      screenshot("/projects/applynk/covers/discovery-desktop.webp", "Opportunity discovery — find relevant opportunities by interest, location and eligibility.", "Discovery"),
      screenshot("/projects/applynk/covers/opportunity-detail.webp", "Opportunity details — review requirements, the deadline and original source.", "Opportunity details"),
    ],
  },
  context: {
    inProduct: true,
    problem: "Opportunities are scattered across university pages, websites and social media, forcing students to check dozens of sources. Duplicate posts and expired deadlines make manual tracking hard to trust.",
    solution: "AppLynk collects raw posts, extracts and verifies key details against source posts, and publishes searchable listings with deadlines, eligibility and direct application links. Automated retention rules remove expired listings.",
  },
  engineering: {
    heading: "Engineering decisions",
    intro: "I built and operate the catalogue, ingestion pipeline and admin tools.",
    items: [
      {
        title: "Reliable data pipelines",
        detail: "Built a PostgreSQL-backed ingestion pipeline with duplicate detection and automatic job recovery to keep listings up to date.",
      },
      {
        title: "AI output validation",
        detail: "Designed structured extraction and source verification, routing uncertain results for manual review before publication.",
      },
      {
        title: "AI cost and reliability",
        detail: "Implemented model fallback, rate-limit handling and an admin dashboard for monitoring token usage, latency and model costs.",
      },
    ],
  },
  architecture: {
    explanation: "Scheduled Python workers turn web and social posts into catalogue listings. PostgreSQL holds the records and task queue, while operators use the admin portal to review listings and retry jobs.",
  },
  stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Next.js", "TypeScript", "GitHub Actions"],
};

export const BAGGAGE_CASE: CaseStudyData = {
  project: BAGGAGE_PROJECT,
  lead: "An AI-assisted operations platform that helps airline ground teams identify at-risk baggage transfers and decide which cases require immediate intervention.",
  meta: "Cathay Hackathon 2026 · Team project · Applied AI & Backend Engineering",
  results: {
    items: [
      { value: "99.5%", label: "smaller serialized AI context", detail: "2.43 MB → 13.3 KB UTF-8 JSON" },
      { value: "1 of 100", label: "upstream fetch under burst", detail: "Concurrent reads for one cache key" },
      { value: "Top 5.4%", label: "Student Track finalist", detail: "36 of 666 student teams selected" },
    ],
    dates: "Offline benchmark against the deterministic synthetic snapshot (anchor 2026-12-13T05:15:32Z) — not measured token savings, API cost reduction or production traffic.",
    link: {
      label: "Benchmark methodology & script",
      href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/docs/ENGINEERING_BENCHMARKS.md",
    },
  },
  product: {
    intro: "Prototype environment using synthetic operational data.",
    screenshots: [
      screenshot("/projects/baggage-recovery-copilot/covers/copilot-response.webp", "Investigate at-risk transfers with context-grounded AI assistance.", "AI Copilot"),
      screenshot("/projects/baggage-recovery-copilot/covers/transfer-control.webp", "Prioritise flights and identify baggage transfers requiring attention.", "Transfer Control"),
      {
        src: "/projects/baggage-recovery-copilot/screenshots/mobile-nfc-sync.webp",
        width: 1080,
        height: 2274,
        label: "Passenger app — tap phone to SmartTag to write baggage details onto the E-ink display via NFC.",
        shortLabel: "NFC Sync",
      },
      {
        src: "/projects/baggage-recovery-copilot/screenshots/mobile-nfc-ready.webp",
        width: 1080,
        height: 2223,
        label: "Passenger app — SmartTag paired and ready for bag drop and journey tracking.",
        shortLabel: "SmartTag Ready",
      },
    ],
  },
  context: {
    inProduct: true,
    problem: "When connecting flights are delayed, ground teams need to quickly identify which bags may miss their connection, understand the available evidence and prioritise recovery actions.",
    solution: "Our team built a flight-first operations workspace that combines baggage status, connection deadlines and risk assessments. An AI Copilot helps staff investigate exceptions and evaluate recovery options within the same workflow.",
  },
  engineering: {
    heading: "Engineering decisions",
    intro: "I built the AI Copilot and staff-side backend services, and contributed to the React Native passenger app. The ML risk model and data collection were built by teammates.",
    items: [
      {
        title: "Shrink and ground AI context",
        detail: "Summarized 1,000 synthetic baggage records into 7 flight summaries and 24 priority bag records alongside intervention deadlines and the team's ML risk assessments. In an offline UTF-8 JSON benchmark (anchor 2026-12-13T05:15:32Z), payload size dropped from 2,428,520 bytes to 13,323 bytes (99.45% smaller).",
        evidenceLinks: [
          { label: "Copilot implementation", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts" },
          { label: "Synthetic snapshot", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/staticDemoData.ts" },
          { label: "Benchmark test", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/engineering-benchmarks.test.ts" },
          { label: "Streaming API", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/app/api/v1/copilot/chat/route.ts" },
        ],
      },
      {
        title: "Control what AI can access",
        detail: "Built a validated operational context that excludes passenger names, booking references and seat numbers. The assistant is instructed to identify missing information rather than invent operational facts, while recovery decisions remain with staff.",
        evidenceLinks: [
          { label: "Context validation", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts" },
          { label: "Copilot regression tests", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/copilot.test.tsx" },
        ],
      },
      {
        title: "Coalesce burst reads and keep data reliable",
        detail: "Implemented backend adapters and an in-process read cache with in-flight promise deduplication. In a deterministic benchmark, 100 concurrent reads sharing one cache key triggered exactly 1 upstream loader execution. Also handled stale assessments, cancelled flights and explicit refreshes.",
        evidenceLinks: [
          { label: "Read cache", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/readCache.ts" },
          { label: "Cache tests", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/read-cache.test.ts" },
          { label: "Transfer adapter", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/liveTransferAdapter.ts" },
          { label: "Adapter tests", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/live-transfer-adapter.test.ts" },
        ],
      },
    ],
  },
  architecture: {
    explanation: "The ML model identifies risky transfers, while the Copilot interprets a compact, sanitized operational snapshot to support staff decisions.",
  },
  stack: ["TypeScript", "Next.js", "React Native", "Expo", "FastAPI", "PostgreSQL"],
};

export const FINSIGHT_CASE: CaseStudyData = {
  project: FINSIGHT_PROJECT,
  lead: "A financial decision-support workspace that helps Hong Kong SMEs assess funding readiness and understand the risks behind their financial position.",
  meta: "BOCHK Challenge 2026 · Team project · Financial Risk & Applied AI",
  results: {
    items: [
      { value: "198", label: "valuation scenarios evaluated", detail: "WACC 3–20% × terminal growth 0–10%" },
      { value: "162 / 162", label: "valid scenarios matched", detail: "Within HK$0.01 (max err HK$0.0000004)" },
      { value: "36 / 36", label: "invalid scenarios suppressed", detail: "WACC ≤ g returned null EV, equity & TV" },
      { value: "5 / 5", label: "accounting faults caught", detail: "Downgraded readiness to not_ready" },
    ],
    dates: "Numerical correctness and rule-enforcement validation against the demo snapshot — not predictive valuation accuracy, calibrated credit-approval scoring or production traffic.",
    link: {
      label: "Benchmark methodology & script",
      href: "https://github.com/lighthouse16/finsight-cfo/blob/main/docs/ENGINEERING_BENCHMARKS.md",
    },
  },
  product: {
    intro: "Local demo environment using synthetic financial records (Novus Retail Solutions Ltd).",
    screenshots: [
      {
        src: "/projects/finsight-cfo/screenshots/credit-readiness.png",
        width: 1200,
        height: 800,
        label: "Credit Readiness — deterministic seven-factor planning tier scorecard with positive and risk drivers.",
        shortLabel: "Credit Readiness",
      },
      {
        src: "/projects/finsight-cfo/screenshots/ai-cfo.png",
        width: 1200,
        height: 800,
        label: "AI CFO — workspace-scoped assistant grounded in computed financial context and visible sources.",
        shortLabel: "AI CFO",
      },
    ],
  },
  context: {
    inProduct: true,
    problem: "SMEs seeking financing need to understand their repayment capacity, financial risks and the evidence supporting their funding applications.",
    solution: "Our team built a financial intelligence workspace that turns company financial records into financial diagnostics, credit-readiness assessments and AI-assisted advisory.",
  },
  engineering: {
    heading: "Engineering decisions",
    intro: "My work focused on rule-based credit scoring, financial risk hardening, AI CFO retrieval and reliable backend services. The valuation foundation includes teammate contributions.",
    items: [
      {
        title: "Enforce accounting integrity before readiness",
        detail: "Built a seven-factor, rule-based credit scorecard where accounting inconsistencies and weak debt-service coverage independently constrain funding readiness regardless of composite score. Fault injection across 5 single-field perturbations (equity +100k, long-term debt +20M, inventory +100k, net PPE +100k, net change in cash +100k) downgraded readiness from bank_review_ready to not_ready in all 5 cases.",
        evidenceLinks: [
          { label: "Credit scorecard", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/credit_scoring_engine.py" },
          { label: "Integrity checks", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/integrity_checks.py" },
          { label: "Rule traceability", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/docs/FINANCE_RULE_TRACEABILITY.md" },
        ],
      },
      {
        title: "Validate DCF boundaries numerically",
        detail: "Verified the team's DCF valuation engine across 198 scenarios (WACC 3–20%, terminal growth 0–10%, 1pp steps) against an independent 50-digit Decimal reference. All 162 valid scenarios matched within HK$0.01 (max error HK$0.0000003806), and all 36 mathematically invalid scenarios (WACC ≤ g) suppressed enterprise value, equity value and Gordon-growth terminal value.",
        evidenceLinks: [
          { label: "Valuation engine", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/valuation_engine.py" },
          { label: "Benchmark script", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/scripts/run_engineering_benchmarks.py" },
        ],
      },
      {
        title: "Ground AI in financial evidence",
        detail: "Implemented workspace-filtered BM25 retrieval over existing indexed document chunks alongside computed financial context. The AI CFO returns explanations with source references and uses deterministic templates when the configured model provider fails.",
        evidenceLinks: [
          { label: "BM25 retrieval", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/data_room/document_index.py" },
          { label: "AI advisory", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/ai_provider.py" },
          { label: "Retrieval tests", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/tests/test_document_index.py" },
        ],
      },
      {
        title: "Preserve analysis and report state",
        detail: "Implemented repository-backed persistence for analysis runs, reports and audit events, and developed a report-generation job lifecycle with progress tracking, retry limits and explicit failure states. Validated the workflow through database-backed integration tests.",
        evidenceLinks: [
          { label: "Database smoke test", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_product_smoke_flow.py" },
          { label: "QA release report", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/docs/QA_RELEASE_REPORT.md" },
        ],
      },
    ],
  },
  architecture: {
    explanation: "Financial calculations and rule-based credit scoring remain deterministic, while the AI CFO interprets computed financial context and retrieved document chunks to support human review.",
  },
  stack: ["Python", "FastAPI", "SQLAlchemy", "BM25", "React", "TypeScript"],
};

export const AI_MMI_CASE: CaseStudyData = {
  project: AI_MMI_PROJECT,
  backHref: "/#experience",
  lead: "Production hosting migration and backend modernisation for an AI-assisted overseas study, work and migration platform.",
  meta: "Wealthskey project · Infrastructure Migration · Backend Engineering · Applied AI · 2026",
  results: { items: [
    { value: "74 of 74", label: "Business tables reconciled", detail: "Matching source and destination row counts after production migration." },
    { value: "+14.3 pp", label: "Language identification accuracy", detail: "42-sample multilingual benchmark." },
  ] },
  product: { screenshots: [screenshot("/projects/ai-mmi/covers/assistant-desktop.webp", "Public AI-mmi assistant")] },
  context: {
    heading: "Challenge",
    problem: "Moving the existing Laravel application from Cloudways to Bluehost required adapting MariaDB 10.11 behaviour to a MySQL 5.7-compatible environment while preserving business data and application behaviour.",
  },
  engineering: {
    heading: "Engineering Delivery & Validation",
    intro: "I worked on the hosting cutover, backend release readiness and multilingual AI validation.",
    items: [
      { title: "Production cutover", detail: "Rehearsed database restoration, resolved MariaDB-to-MySQL compatibility issues, reconciled source and destination business tables and retained a rollback target before switching production hosting." },
      { title: "Verified deployment", detail: "Contributed to the Laravel 12 upgrade and repeatable staging release automation. Verified 68 release checksums, DB/file backups, HTTP smoke tests, dependency parity and recovery via automatic rollback before staging acceptance." },
      { title: "AI evaluation & operational controls", detail: "Benchmarked multilingual speech and language-identification approaches. Built and exercised bounded staging acceptance checks for provider-quota failures, concurrent requests and non-billable kill switches, with billable voice features kept disabled by default." },
    ],
  },
  architecture: {
    heading: "Delivery scope",
    stages: [
      { title: "Cloudways", detail: "Existing production hosting" },
      { title: "Compatibility rehearsal", detail: "Database restoration and checks" },
      { title: "Bluehost", detail: "Destination environment" },
      { title: "Verified cutover", detail: "Data reconciliation and rollback path" },
    ],
    explanation: "Completed the production hosting migration, then verified the integrated framework upgrade on staging with billable AI endpoints disabled.",
  },
  stack: ["PHP", "Laravel", "MariaDB", "MySQL", "Linux", "Git"],
};

export const CANDYYDATE_CASE: CaseStudyData = {
  project: CANDYYDATE_PROJECT,
  backHref: "/#experience",
  lead: "Backend engineering for reliable booking, payment and membership workflows.",
  meta: "Wealthskey project · Backend Engineering · Transaction Integrity · 2026",
  product: { screenshots: [screenshot("/projects/candyydate/covers/events-discovery.webp", "Public Events discovery")] },
  context: {
    heading: "Problem",
    problem: "Candyydate's social events allow both guests and members to register. Customer identity, ownership and payment state must remain consistent through sign-in, external checkout and asynchronous payment events.",
  },
  engineering: {
    heading: "Transaction Integrity",
    intro: "I contributed to booking and payment workflows, focusing on preserving correct state under retries, contention and asynchronous provider events.",
    items: [
      { title: "Booking access", detail: "Enforced ownership independently of sign-in state and limited guests' confirmation access; validated cancellation permissions and booking-state transitions." },
      { title: "Payment and seat consistency", detail: "Handled late payments and competing requests for the final available seat. Payments requiring investigation enter a staff-review state rather than issuing an invalid booking confirmation." },
      { title: "Idempotent transactions", detail: "Used verified payment evidence and correct checkout-session references; guarded duplicate and out-of-order events, refunds and entitlements. Verified conflict, replay and cancellation scenarios with database-backed acceptance tests." },
    ],
  },
  architecture: {
    heading: "Transaction flow",
    stages: [
      { title: "Checkout", detail: "Member or guest booking" },
      { title: "Payment evidence", detail: "Verified provider events" },
      { title: "Seat allocation", detail: "Transactional availability checks" },
      { title: "Confirmed / review", detail: "Correct booking state" },
    ],
    branch: "Duplicate events → idempotent result",
    explanation: "Database-backed acceptance scenarios covered booking conflicts, cancellations, payment replays and payments requiring staff review.",
  },
  stack: ["TypeScript", "PostgreSQL", "Stripe", "React"],
};

export const REFERENCED_CASES: Record<string, CaseStudyData> = {
  [AI_MMI_PROJECT.slug]: AI_MMI_CASE,
  [CANDYYDATE_PROJECT.slug]: CANDYYDATE_CASE,
};
