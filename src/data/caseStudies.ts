import { APPLYNK_METRICS, APPLYNK_PROJECT, BAGGAGE_PROJECT, FINSIGHT_PROJECT, AI_MMI_PROJECT, CANDYYDATE_PROJECT, type ProjectData } from "./projects";

type Entry = { title: string; detail: string };
type Screenshot = { src: string; width: number; height: number; label: string };
type Result = { value: string; label: string; detail?: string };

export interface CaseStudyData {
  project: ProjectData;
  lead: string;
  meta: string;
  backHref?: string;
  results?: { items: Result[]; dates?: string; note?: string };
  product?: { intro?: string; screenshots?: Screenshot[]; items?: Entry[] };
  context: { heading?: string; problem: string; solution?: string };
  engineering: { heading: string; intro: string; items: Entry[] };
  architecture: { heading?: string; stages: Entry[]; notes?: Entry[]; explanation?: string; branch?: string; rawOutcomes?: boolean };
  stack: string[];
  links?: { label: string; href: string }[];
}

const count = (n: number) => n.toLocaleString("en-US");
const screenshot = (src: string, label: string): Screenshot => ({ src, width: 1023, height: 682, label });

export const APPLYNK_CASE: CaseStudyData = {
  project: APPLYNK_PROJECT,
  lead: "A full-stack platform that turns scattered academic and career announcements into a searchable, up-to-date opportunity catalogue for students in Vietnam.",
  meta: "Independent product · Full-stack, Data & Applied AI Engineering · 2026",
  results: {
    items: [
      { value: count(APPLYNK_METRICS.rawAnnouncements), label: "Raw announcements ingested" },
      { value: count(APPLYNK_METRICS.uniqueVisitors), label: "Unique visitors" },
      { value: count(APPLYNK_METRICS.outboundClicks), label: "Outbound application clicks" },
    ],
    dates: `Ingestion: ${APPLYNK_METRICS.ingestionPeriod} · PostHog: ${APPLYNK_METRICS.reportingPeriod}`,
    note: APPLYNK_METRICS.secondaryNote,
  },
  product: {
    screenshots: [
      screenshot("/projects/applynk/covers/discovery-desktop.webp", "Opportunity discovery — find relevant opportunities by interest, location and eligibility."),
      screenshot("/projects/applynk/covers/opportunity-detail.webp", "Opportunity details — review requirements, the deadline and original source."),
    ],
  },
  context: {
    problem: "Scholarships, competitions and internships are scattered across inconsistent announcements. Duplicate posts, inaccurate extraction and expired listings make a useful catalogue difficult to maintain.",
    solution: "AppLynk automates collection, validation and publication, maintaining a searchable catalogue as opportunities open and close.",
  },
  engineering: {
    heading: "Data & AI Engineering",
    intro: "I designed, built, deployed and maintain the full-stack product independently.",
    items: [
      { title: "Reliable data pipelines", detail: "Built an automated ingestion pipeline with exact and near-duplicate detection, PostgreSQL-backed workers, recoverable task leases and retries. Added deadline- and engagement-aware retention to keep the catalogue current." },
      { title: "AI output quality", detail: "Designed structured extraction and custom grounding checks for dates, amounts and key facts against the original announcement. Failed grounding checks block unreliable records; a confidence score determines whether valid candidates can be published automatically or need review." },
      { title: "AI operations", detail: "Built a server-side model gateway that tracks input/output tokens and latency by model, with rate-limit handling and provider fallback. Developed an admin dashboard for monitoring provider spend, quotas and availability, alongside pipeline runs and failed-task recovery." },
    ],
  },
  architecture: {
    stages: [
      { title: "Sources", detail: "Web and social announcements" },
      { title: "Screen & deduplicate", detail: "Exact and near-duplicate detection" },
      { title: "Extract & validate", detail: "Structured output and grounding" },
      { title: "Live catalogue", detail: "Search and deadline-aware retention" },
    ],
    branch: "Uncertain records → review · Invalid records → reject",
    notes: [
      { title: "Data operations", detail: "Worker queue, recoverable leases, retries and failed-task recovery." },
      { title: "Model operations", detail: "Provider fallback · Token and latency metrics · Spend and quota visibility" },
    ],
    rawOutcomes: true,
  },
  stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Next.js", "TypeScript", "GitHub Actions"],
};

export const BAGGAGE_CASE: CaseStudyData = {
  project: BAGGAGE_PROJECT,
  lead: "An operations platform that helps airline ground teams identify at-risk baggage transfers, investigate exceptions and prioritise recovery.",
  meta: "Cathay Hackathon 2026 · Team project · AI Copilot & Backend Engineering",
  results: { items: [{ value: "Top 5.4%", label: "Student Track finalist", detail: "36 of 666 student teams selected" }] },
  product: {
    intro: "Simulated operations workspace.",
    screenshots: [
      screenshot("/projects/baggage-recovery-copilot/covers/transfer-control.webp", "Prioritise flights — identify transfers requiring attention."),
      screenshot("/projects/baggage-recovery-copilot/covers/copilot-response.webp", "Investigate with Copilot — examine baggage risks using flight and case context."),
    ],
  },
  context: {
    problem: "With tight flight connections, ground staff must identify which bags are at risk and understand the operational evidence behind each case.",
    solution: "Our team connected flight, baggage and risk information in one investigation workflow. Copilot explains the available evidence and links staff back to the cases they need to review.",
  },
  engineering: {
    heading: "Operational AI Integration",
    intro: "I built the AI Copilot integration, staff-side backend services and passenger mobile workflows.",
    items: [
      { title: "Context-grounded Copilot", detail: "Integrated a streaming, multi-provider assistant into the staff investigation workflow. It uses the team's risk assessments, flight deadlines and baggage status to explain operational exceptions and link staff to the relevant records." },
      { title: "Bounded AI requests", detail: "Validated requests before model dispatch, restricted the context sent to the provider to approved operational fields and excluded passenger identity and booking references. Regression tests cover malformed inputs, sensitive-data exclusion and streaming behaviour." },
      { title: "Cross-system delivery", detail: "Built staff-side flight and baggage adapters, cache invalidation and passenger mobile journey and issue-reporting workflows. Used different cache lifetimes for rapidly changing baggage status and more stable schedules." },
    ],
  },
  architecture: {
    stages: [
      { title: "Operational data", detail: "Flights, bags and team risk model" },
      { title: "Validated context", detail: "Approved fields only" },
      { title: "AI Copilot", detail: "Grounded streaming responses" },
      { title: "Staff investigation", detail: "Open relevant flight and bag records" },
    ],
    explanation: "The team model estimates transfer risk; Copilot uses the operational snapshot to explain the assessment and direct staff to the relevant records.",
    notes: [{ title: "Passenger workflow", detail: "Mobile journey and issue reporting connect to shared operational data." }],
  },
  stack: ["TypeScript", "Next.js", "React Native", "Expo", "FastAPI", "PostgreSQL"],
  links: [
    { label: "Copilot API", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/app/api/v1/copilot/chat/route.ts" },
    { label: "Context & streaming", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/src/lib/copilot.ts" },
    { label: "Regression tests", href: "https://github.com/lighthouse16/polyaero-cathay-smarttag/blob/main/apps/staff/tests/copilot.test.tsx" },
  ],
};

export const FINSIGHT_CASE: CaseStudyData = {
  project: FINSIGHT_PROJECT,
  lead: "A financial intelligence copilot that helps Hong Kong SMEs assess funding readiness and understand the factors behind their financial position.",
  meta: "BOCHK Challenge 2026 · Team project · Financial Risk & Applied AI",
  product: {
    items: [
      { title: "Credit readiness", detail: "See financial strengths, risk drivers and areas requiring review." },
      { title: "AI CFO", detail: "Ask questions about the assessment and inspect the supporting financial evidence." },
    ],
  },
  context: {
    problem: "SMEs preparing for financing discussions need to understand their repayment capacity, financial risks and the records supporting an assessment.",
    solution: "Our team built a workflow that combines financial statement analysis, valuation and credit-readiness scoring with AI advisory grounded in the company's own data.",
  },
  engineering: {
    heading: "Risk Scoring & AI Advisory",
    intro: "I developed the credit-readiness scoring and AI CFO advisory components.",
    items: [
      { title: "Explainable risk assessment", detail: "Implemented a seven-factor credit-readiness scorecard combining liquidity, leverage, debt-service coverage and other financial risks. Separately enforced constraints for accounting inconsistencies and repayment-capacity stress, preventing a favourable composite score from masking material concerns." },
      { title: "Evidence retrieval", detail: "Built a workspace-scoped BM25 document index that retrieves relevant excerpts and source references alongside structured financial metrics. Regression tests verify ranking, empty results and separation of documents between workspaces." },
      { title: "Controlled AI advisory", detail: "Combined computed financial outputs and retrieved documents into source-linked explanations. Implemented deterministic fallback and safeguards against unsupported credit-approval claims, keeping financial calculations in the finance engine and lending decisions with human reviewers." },
    ],
  },
  architecture: {
    stages: [
      { title: "Financial records", detail: "Team financial analysis engine" },
      { title: "Credit readiness", detail: "Scorecard and hard constraints" },
      { title: "AI CFO", detail: "Source-linked explanations" },
      { title: "Human review", detail: "Funding-readiness discussion" },
    ],
    branch: "Workspace documents → BM25 retrieval → AI CFO",
    explanation: "Computed financial results and retrieved evidence feed the advisory component; the scorecard supports review rather than making a credit-approval decision.",
  },
  stack: ["Python", "FastAPI", "BM25", "React", "TypeScript"],
  links: [
    { label: "Risk scoring", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/credit_scoring_engine.py" },
    { label: "Document retrieval", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/data_room/document_index.py" },
    { label: "AI advisory", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/services/advisory/ai_provider.py" },
    { label: "Retrieval tests", href: "https://github.com/lighthouse16/finsight-cfo/blob/main/backend/app/tests/test_document_index.py" },
  ],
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
  [BAGGAGE_PROJECT.slug]: BAGGAGE_CASE,
  [FINSIGHT_PROJECT.slug]: FINSIGHT_CASE,
  [AI_MMI_PROJECT.slug]: AI_MMI_CASE,
  [CANDYYDATE_PROJECT.slug]: CANDYYDATE_CASE,
};
