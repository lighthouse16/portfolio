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
  engineering: { heading: string; intro: string; items: Entry[]; anchor?: string };
  architecture: { heading?: string; stages?: Entry[]; notes?: Entry[]; explanation?: string; branch?: string; anchor?: string };
  stack: string[];
  links?: { label: string; href: string }[];
}

const count = (n: number) => n.toLocaleString("en-US");
const screenshot = (src: string, label: string, shortLabel?: string): Screenshot => ({ src, width: 1023, height: 682, label, shortLabel });

export const APPLYNK_CASE: CaseStudyData = {
  project: APPLYNK_PROJECT,
  lead: "A live platform that turns scattered posts about scholarships, internships and competitions into a searchable, up-to-date opportunity catalogue for students in Vietnam.",
  meta: "Independent full-stack product · Data & Applied AI Engineering · 2026",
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
  secondaryAction: { label: "Live website", href: "https://cathay.haidangtrih.me/" },
  endNav: {
    allHref: "/#projects",
    allLabel: "All projects",
    nextHref: FINSIGHT_PROJECT.href,
    nextLabel: `Next project (${FINSIGHT_PROJECT.title})`,
  },
  results: {
    items: [
      { value: "99.5%", label: "Smaller AI context", detail: "2.43 MB → 13.3 KB" },
      { value: "100 → 1", label: "Coalesced reads", detail: "Concurrent requests for the same data" },
      { value: "Top 5.4%", label: "Cathay Hackathon", detail: "Student Track finalist" },
    ],
    link: {
      label: "Simulated workload benchmark · Methodology",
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
        title: "Context-efficient AI",
        detail: "Aggregated flight conditions and prioritized at-risk baggage to give the Copilot relevant operational context instead of the entire dataset.",
        evidenceLinks: [
          { label: "Copilot implementation", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts" },
          { label: "Benchmark methodology", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/docs/ENGINEERING_BENCHMARKS.md" },
        ],
      },
      {
        title: "Privacy-aware decision support",
        detail: "Grounded AI responses in validated operational data while keeping sensitive passenger information outside the model's context.",
        evidenceLinks: [
          { label: "Context validation", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts" },
          { label: "Copilot tests", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/copilot.test.tsx" },
        ],
      },
      {
        title: "Efficient concurrent data access",
        detail: "Implemented request coalescing and server-side caching to avoid redundant backend calls during concurrent requests.",
        evidenceLinks: [
          { label: "Read cache", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/readCache.ts" },
          { label: "Cache tests", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/read-cache.test.ts" },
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
  lead: "Financial intelligence and AI-assisted funding readiness for SMEs.",
  meta: "BOCHK Challenge 2026 · Team project",
  secondaryAction: { label: "View architecture", href: "#architecture" },
  endNav: {
    allHref: "/#projects",
    allLabel: "All projects",
    nextHref: APPLYNK_PROJECT.href,
    nextLabel: `Next project (${APPLYNK_PROJECT.title})`,
  },
  product: {
    intro: "Product demo using synthetic company financial records.",
    screenshots: [
      {
        src: "/projects/finsight-cfo/screenshots/credit-readiness.png",
        width: 1200,
        height: 800,
        label: "Credit Readiness — credit scorecard, risk drivers and funding readiness.",
        shortLabel: "Credit Readiness",
      },
      {
        src: "/projects/finsight-cfo/screenshots/ai-cfo.png",
        width: 1200,
        height: 800,
        label: "AI CFO — financial advice with source references.",
        shortLabel: "AI CFO",
      },
    ],
  },
  context: {
    inProduct: true,
    problem: "SMEs preparing for financing need to understand their financial position, repayment capacity and risks before speaking to lenders.",
    solution: "Our team built a workspace that turns company financial statements into credit assessments, business valuations and source-grounded financial advice.",
  },
  engineering: {
    heading: "Engineering & validation",
    anchor: "engineering",
    intro: "My contributions covered credit scoring, benchmark validation, AI CFO retrieval and backend persistence. The valuation engine was developed by the team.",
    items: [
      {
        title: "Financial risk controls",
        detail: "Accounting integrity checks override the credit score when financial records are inconsistent. All five accounting errors injected into the demo records correctly restricted funding readiness.",
        evidenceLinks: [
          { label: "Credit scorecard", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/credit_scoring_engine.py" },
          { label: "Integrity checks", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/integrity_checks.py" },
          { label: "Validation benchmark", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/docs/ENGINEERING_BENCHMARKS.md" },
        ],
      },
      {
        title: "Reliable valuation",
        detail: "I validated the team's discounted cash flow (DCF) engine against an independent numerical reference. Across 198 demo scenarios, valid calculations matched within HK$0.01 and 36 invalid scenarios were correctly rejected when the discount rate was at or below terminal growth.",
        evidenceLinks: [
          { label: "Valuation engine", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/financials/valuation_engine.py" },
          { label: "Benchmark script", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/scripts/run_engineering_benchmarks.py" },
        ],
      },
      {
        title: "Evidence-grounded AI",
        detail: "I combined computed financial metrics with workspace-scoped BM25 document retrieval to support traceable AI-generated advice, with source references and a deterministic fallback.",
        evidenceLinks: [
          { label: "BM25 retrieval", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/data_room/document_index.py" },
          { label: "AI advisory", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/ai_provider.py" },
          { label: "Retrieval tests", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/tests/test_document_index.py" },
        ],
      },
      {
        title: "Backend reliability",
        detail: "I added persistent analysis and report state, along with a report job lifecycle that records failures and supports controlled retries.",
        evidenceLinks: [
          { label: "Analysis persistence test", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_analysis_run_runtime_persistence.py" },
          { label: "Report job test", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_report_generation_job_service.py" },
          { label: "Retry tests", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/tests/test_job_service.py" },
        ],
      },
    ],
  },
  architecture: {
    anchor: "architecture",
    explanation: "The finance engine computes valuations and credit-readiness inputs. AI CFO uses calculated financial context and retrieved document excerpts to support human review.",
  },
  stack: ["Python", "FastAPI", "SQLAlchemy", "BM25", "React", "TypeScript"],
};

export const AI_MMI_CASE: CaseStudyData = {
  project: AI_MMI_PROJECT,
  backHref: "/#experience",
  lead: "Production migration and backend modernization for an AI-assisted study and mobility platform.",
  meta: "Wealthskey project · Production Engineering · Applied AI · 2026",
  secondaryAction: { label: "View migration flow", href: "#system" },
  endNav: {
    allHref: "/#experience",
    allLabel: "All experience",
    nextHref: CANDYYDATE_PROJECT.href,
    nextLabel: `Next project (${CANDYYDATE_PROJECT.title})`,
  },
  results: {
    items: [
      {
        value: "Cloudways → Bluehost",
        label: "Production cutover completed",
        detail: "Cross-engine database compatibility validated across MariaDB 10.11 and MySQL 5.7-compatible hosting.",
      },
      {
        value: "+14.3 pp",
        label: "Language identification accuracy",
        detail: "42-sample exploratory benchmark across seven languages (Qwen 42/42 vs Whisper 36/42); evaluation only, not deployed in production.",
      },
    ],
  },
  product: {
    screenshots: [
      screenshot("/projects/ai-mmi/covers/assistant-desktop.webp", "Public AI-mmi study and migration assistant interface."),
    ],
  },
  context: {
    inProduct: true,
    problem: "Moving an existing customer-facing application between hosting environments required reconciling database engine differences without disrupting study, migration or advisory workflows.",
    solution: "Handled the infrastructure migration, cross-engine compatibility checks, controlled release process and exploratory multilingual voice AI evaluation (staged separately from the historical migration).",
  },
  engineering: {
    heading: "Engineering decisions",
    intro: "AI-mmi is an existing commercial platform at Wealthskey. My work focused on hosting migration, database compatibility, release reliability and staged multilingual AI evaluation.",
    items: [
      {
        title: "Cross-engine data integrity",
        detail: "A clean SQL import does not guarantee identical behavior across database engines. Compared MariaDB 10.11 against a MySQL 5.7-compatible target to preserve validation invariants and verify existing application behavior on both engines before cutover.",
      },
      {
        title: "Recoverable production releases",
        detail: "Separated the historical hosting cutover from later staged modernization. Used isolated rehearsal, artifact validation, staged swaps, post-cutover checks and a recoverable rollback path so release issues could be reversed safely.",
      },
      {
        title: "Multilingual AI evaluation and integration",
        detail: "Evaluated speech language-identification models to distinguish Cantonese from Mandarin in an existing voice-chat workflow, informing provider selection. Added bounded concurrency, cost safeguards and kill switches for controlled staging pilots; final voice rollout remains staged.",
      },
    ],
  },
  architecture: {
    heading: "Migration flow",
    explanation: "Isolated compatibility rehearsal and post-cutover validation gated the hosting move while keeping the prior state recoverable.",
  },
  stack: ["PHP", "Laravel", "MariaDB", "MySQL", "Linux", "Git"],
};

export const CANDYYDATE_CASE: CaseStudyData = {
  project: CANDYYDATE_PROJECT,
  backHref: "/#experience",
  lead: "Event booking and payment workflows for a community platform, keeping reservations, payment settlement and financial records consistent.",
  meta: "Wealthskey project · Backend Engineering · Transactional Systems · 2026",
  secondaryAction: { label: "View transaction flow", href: "#system" },
  endNav: {
    allHref: "/#experience",
    allLabel: "All experience",
    nextHref: AI_MMI_PROJECT.href,
    nextLabel: `Next project (${AI_MMI_PROJECT.title})`,
  },
  product: {
    screenshots: [
      screenshot("/projects/candyydate/covers/events-discovery.webp", "Public event discovery with member pricing and private venue protection.", "Event discovery"),
      screenshot("/projects/candyydate/covers/events-booking-overview.webp", "Member and guest booking flow leading to post-confirmation venue access.", "Booking overview"),
    ],
  },
  context: {
    inProduct: true,
    problem: "Public and member event registrations share limited capacity across asynchronous external checkout, delayed payment confirmations and existing registration flows.",
    solution: "Built the Events booking, payment reconciliation and financial reporting workflows within the existing platform, preserving compatibility with legacy registrations and waitlists. Delivered across merged Events workstreams; live database migration and publication are separate release gates.",
  },
  engineering: {
    heading: "Engineering decisions",
    intro: "Candyydate is an existing community platform at Wealthskey. My work covered the Events domain — reservations, payment reconciliation and financial reporting — not matching, AI companion or the full product.",
    items: [
      {
        title: "Atomic seat reservations",
        detail: "Treated availability, temporary holds and confirmed bookings as distinct states. Transactional capacity checks protect competing registrations while keeping legacy registrations, duplicate checks and complimentary waitlists coherent across old and new flows.",
      },
      {
        title: "Payment reconciliation and exception recovery",
        detail: "External payment settlement does not always align with seat availability. If a hold expires and another attendee claims the final seat before a late payment arrives, the system rechecks eligibility and capacity, records the received funds and routes the case for staff review and refund instead of confirming a second booking.",
      },
      {
        title: "Auditable financial records",
        detail: "Retained payment and refund records independently of booking status. Supported settlement and refund reconciliation, currency-specific totals, GST-inclusive calculations, partial-refund allocation and operational financial reporting without mixing currencies.",
      },
    ],
  },
  architecture: {
    heading: "Transaction flow",
    explanation: "Verified payment triggers a fresh eligibility and capacity check so both valid and contested settlements preserve an auditable financial record.",
  },
  stack: ["TypeScript", "React", "PostgreSQL", "Stripe"],
};

export const REFERENCED_CASES: Record<string, CaseStudyData> = {};
