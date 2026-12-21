export interface ProjectMetrics {
  pageviews: number;
  rawAnnouncements: number;
  outboundClicks: number;
  applyVisitors: number;
  liveListings: number;
  processed: number;
  rejected: number;
  ingestionPeriod: string;
  uniqueVisitors: number;
  reportingPeriod: string;
  reportingPeriodFull: string;
  snapshotDate: string;
  source: string;
  usageLine: string;
  secondaryNote: string;
  summaryText: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  subtitle: string;
  cardDescription: string;
  href: string;
  context: string;
  origin: "independent" | "wealthskey" | "seas" | "cathay-hackathon" | "bochk-challenge";
  cover: { src: string; width: number; height: number; position: string; alt: string };
  liveUrl: string;
  status: string;
  ctaLabel: string;
  statusSummary?: string;
  metrics?: ProjectMetrics;
}

export const APPLYNK_METRICS: ProjectMetrics = {
  rawAnnouncements: 5052,
  uniqueVisitors: 331,
  pageviews: 1404,
  outboundClicks: 48,
  applyVisitors: 40,
  liveListings: 256,
  processed: 701,
  rejected: 4351,
  ingestionPeriod: "5 Aug – 20 Dec 2026",
  reportingPeriod: "29 Oct – 20 Dec 2026",
  reportingPeriodFull: "29 October – 20 December 2026",
  snapshotDate: "20 Dec 2026",
  source: "PostHog",
  usageLine: "331 unique visitors · 40 visitors who clicked Apply",
  secondaryNote: "256 live listings as of 20 Dec 2026.",
  summaryText: "AppLynk ingested 5,052 raw posts and recorded 331 unique visitors and 40 visitors who clicked Apply across the respective reporting windows.",
};

export const APPLYNK_PROJECT: ProjectData = {
  slug: "applynk",
  title: "AppLynk",
  subtitle: "Full-stack opportunity discovery and data engineering platform",
  cardDescription:
    "A live academic and career opportunity catalogue, powered by an AI pipeline that ingested 5,052 raw posts.",
  context: "Independent full-stack product · 2026",
  origin: "independent",
  cover: { src: "/projects/applynk/covers/applynk-cover.png", width: 627, height: 418, position: "50% 20%", alt: "AppLynk opportunity discovery interface" },
  href: "/projects/applynk/",
  liveUrl: "https://applynk.io.vn/en",
  status: "Live web application",
  ctaLabel: "Live website",
  statusSummary:
    "AppLynk is available as a live Vietnamese and English opportunity discovery platform. The public website lets visitors browse and search structured opportunity listings.",
  metrics: APPLYNK_METRICS,
};

export const DEEPFLOOD_PROJECT: ProjectData = {
  slug: "deepflood",
  title: "DeepFlood",
  subtitle: "Leakage-aware hydrological time-series nowcasting",
  cardDescription:
    "A basin-specific machine learning system for same-day streamflow nowcasting using temporal modeling, leakage-aware validation, and peak-sensitive training.",
  context: "Originated at SEAS · Independent continuation",
  origin: "seas",
  cover: { src: "/projects/deepflood/covers/deepflood-cover.png", width: 627, height: 418, position: "50% 20%", alt: "DeepFlood cover" },
  href: "/projects/deepflood/",
  liveUrl: "https://deepflood.haidangtrih.me/",
  status: "Research prototype · Evaluation dashboard",
  ctaLabel: "Live dashboard",
};

const wealthskeyContext = "Wealthskey Limited · 2026";

export const AI_MMI_PROJECT: ProjectData = {
  slug: "ai-mmi",
  title: "AI-mmi",
  subtitle: "Production hosting migration and backend modernisation",
  cardDescription: "Production hosting migration, backend release validation and multilingual AI evaluation.",
  context: wealthskeyContext,
  origin: "wealthskey",
  cover: { src: "/projects/ai-mmi/covers/ai-mmi-cover.png", width: 627, height: 418, position: "50% 20%", alt: "AI-mmi cover" },
  href: "/projects/ai-mmi/",
  liveUrl: "https://ai-mmi.com/en",
  status: "Public product",
  ctaLabel: "Visit AI-mmi",
};

export const CANDYYDATE_PROJECT: ProjectData = {
  slug: "candyydate",
  title: "Candyydate",
  subtitle: "Backend engineering for booking, payment and membership workflows",
  cardDescription: "Backend engineering for booking, payment and membership workflows. The cover shows its public Events workstream.",
  context: wealthskeyContext,
  origin: "wealthskey",
  cover: { src: "/projects/candyydate/covers/candyydate-cover.png", width: 627, height: 418, position: "50% 20%", alt: "Candyydate cover" },
  href: "/projects/candyydate/",
  liveUrl: "https://candyydate.com/",
  status: "Public product",
  ctaLabel: "Visit Candyydate",
};

export const BAGGAGE_PROJECT: ProjectData = {
  slug: "baggage-recovery-copilot",
  title: "Baggage Recovery Copilot",
  subtitle: "Baggage transfer decision-support prototype",
  cardDescription: "An operations platform that helps ground teams identify at-risk baggage transfers and investigate recovery options.",
  context: "Cathay Hackathon 2026 · Team project",
  origin: "cathay-hackathon",
  cover: { src: "/projects/baggage-recovery-copilot/covers/cathay-cover.png", width: 627, height: 418, position: "50% 20%", alt: "Baggage Recovery Copilot cover" },
  href: "/projects/baggage-recovery-copilot/",
  liveUrl: "https://github.com/lighthouse16/polyaero-cathay-smarttag",
  status: "Static demo · Synthetic data",
  ctaLabel: "View GitHub repository",
};

export const FINSIGHT_PROJECT: ProjectData = {
  slug: "finsight-cfo",
  title: "FinSight CFO",
  subtitle: "Financial intelligence and credit-readiness advisory",
  cardDescription: "A financial intelligence copilot that helps Hong Kong SMEs understand credit readiness and prepare for funding conversations.",
  context: "BOCHK Challenge 2026 · Team project",
  origin: "bochk-challenge",
  cover: { src: "/projects/finsight-cfo/covers/finsight-cover.png", width: 627, height: 418, position: "50% 50%", alt: "FinSight CFO workflow diagram: financial records and document retrieval feeding source-linked advisory" },
  href: "/projects/finsight-cfo/",
  liveUrl: "https://github.com/lighthouse16/finsight-cfo",
  status: "Challenge MVP",
  ctaLabel: "View source",
};

export const PROJECT_REFERENCES = [AI_MMI_PROJECT, CANDYYDATE_PROJECT, BAGGAGE_PROJECT, FINSIGHT_PROJECT];

type ProjectPreview = {
  slug: string;
  title: string;
  href: string;
  credit: string;
  category: string;
  summary: string;
  technical: string;
  evidence: [string, string];
  tags: string[];
  image: { src: string; width: number; height: number; alt: string };
};

export const PROJECTS: ProjectPreview[] = [
  {
    slug: APPLYNK_PROJECT.slug, title: APPLYNK_PROJECT.title, href: APPLYNK_PROJECT.href,
    credit: "Independent full-stack product · 2026",
    category: "Data & Applied AI Engineering",
    summary: "A live academic and career opportunity catalogue, powered by an AI pipeline that ingested 5,052 raw posts.",
    technical: "Recoverable data pipelines, structured extraction, factual validation, and provider cost monitoring.",
    evidence: ["Data pipelines", "AI operations"],
    tags: ["Applied AI", "Backend", "Data Engineering"],
    image: { src: "/projects/applynk/applynk-logo.svg", width: 32, height: 32, alt: "AppLynk logo" },
  },
  {
    slug: BAGGAGE_PROJECT.slug, title: BAGGAGE_PROJECT.title, href: BAGGAGE_PROJECT.href,
    credit: "Cathay Hackathon 2026 · Team project",
    category: "AI Copilot & Backend Engineering",
    summary: "Helps ground teams identify at-risk baggage transfers and investigate recovery options.",
    technical: "Operational context, multi-provider streaming AI, privacy boundaries, and backend integration.",
    evidence: ["AI Copilot", "Backend Engineering"],
    tags: ["Applied AI", "Backend", "Integration"],
    image: { src: "/projects/baggage-recovery-copilot/baggage-logo.svg", width: 256, height: 256, alt: "Baggage Recovery Copilot logo" },
  },
  {
    slug: FINSIGHT_PROJECT.slug, title: FINSIGHT_PROJECT.title, href: FINSIGHT_PROJECT.href,
    credit: "BOCHK Challenge 2026 · Team project",
    category: "Financial Risk & Applied AI",
    summary: "Helps SMEs understand credit readiness and prepare for funding conversations.",
    technical: "Explainable risk scoring, workspace-scoped retrieval, source-linked AI advisory.",
    evidence: ["Financial risk scoring", "Document retrieval"],
    tags: ["FinTech", "Applied AI", "Retrieval"],
    image: { src: "/projects/finsight-cfo/finsight-logo.svg", width: 257, height: 263, alt: "FinSight CFO logo" },
  },
];
