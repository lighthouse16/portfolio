export interface ProjectMetrics {
  pageviews: number;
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
  origin: "independent" | "wealthskey" | "seas" | "cathay-hackathon";
  cover: { src: string; width: number; height: number; position: string; alt: string };
  liveUrl: string;
  status: string;
  ctaLabel: string;
  statusSummary?: string;
  metrics?: ProjectMetrics;
}

const appLynkVisitors = 340;
const appLynkPageviews = 976;
const appLynkPeriod = "27 Sep to 28 Oct 2026";
const appLynkPeriodFull = "27 September and 28 October 2026";
const appLynkSnapshotDate = "28 October 2026";
const appLynkSource = "Vercel Web Analytics";

export const APPLYNK_METRICS: ProjectMetrics = {
  pageviews: appLynkPageviews,
  uniqueVisitors: appLynkVisitors,
  reportingPeriod: appLynkPeriod,
  reportingPeriodFull: appLynkPeriodFull,
  snapshotDate: appLynkSnapshotDate,
  source: appLynkSource,
  usageLine: `${appLynkVisitors} unique visitors · ${appLynkPageviews} pageviews`,
  secondaryNote:
    "Website traffic during the reporting period; not registered-user or application-conversion figures.",
  summaryText: `AppLynk recorded ${appLynkPageviews} pageviews and ${appLynkVisitors} unique visitors between ${appLynkPeriodFull}, according to ${appLynkSource}.`,
};

export const APPLYNK_PROJECT: ProjectData = {
  slug: "applynk",
  title: "AppLynk",
  subtitle: "AI-assisted opportunity discovery and data processing platform",
  cardDescription:
    "A bilingual opportunity discovery platform that turns fragmented web and social posts into structured, searchable listings.",
  context: "Independent product · 2026",
  origin: "independent",
  cover: { src: "/projects/applynk/covers/discovery-desktop.webp", width: 1023, height: 682, position: "50% 12%", alt: "AppLynk opportunity discovery interface" },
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
  cover: { src: "/projects/deepflood/covers/streamflow-evaluation.webp", width: 1023, height: 682, position: "50% 58%", alt: "DeepFlood observed and predicted streamflow evaluation dashboard" },
  href: "/projects/deepflood/",
  liveUrl: "https://deepflood.haidangtrih.me/",
  status: "Research prototype · Evaluation dashboard",
  ctaLabel: "Live dashboard",
};

const wealthskeyContext = "Wealthskey Limited · 2026";

const AI_MMI_PROJECT: ProjectData = {
  slug: "ai-mmi",
  title: "AI-mmi",
  subtitle: "Applied AI integration and commercial application engineering",
  cardDescription: "Applied AI integration, commercial application engineering, and platform reliability.",
  context: wealthskeyContext,
  origin: "wealthskey",
  cover: { src: "/projects/ai-mmi/covers/visa-assistance.webp", width: 1023, height: 682, position: "50% 44%", alt: "Public AI-mmi visa assistance page with its assistant panel" },
  href: "/projects/ai-mmi/",
  liveUrl: "https://ai-mmi.com/en",
  status: "Public product",
  ctaLabel: "Visit AI-mmi",
};

const CANDYYDATE_PROJECT: ProjectData = {
  slug: "candyydate",
  title: "Candyydate",
  subtitle: "Full-stack engineering for a relationship and community platform",
  cardDescription: "Full-stack engineering for a relationship and community platform. The cover shows its public Events workstream.",
  context: wealthskeyContext,
  origin: "wealthskey",
  cover: { src: "/projects/candyydate/covers/events-discovery.webp", width: 1023, height: 682, position: "50% 30%", alt: "Candyydate public Events discovery page" },
  href: "/projects/candyydate/",
  liveUrl: "https://candyydate.com/",
  status: "Public product",
  ctaLabel: "Visit Candyydate",
};

const BAGGAGE_PROJECT: ProjectData = {
  slug: "baggage-recovery-copilot",
  title: "Baggage Recovery Copilot",
  subtitle: "Baggage transfer decision-support prototype",
  cardDescription: "A team hackathon prototype integrating a staff workbench, passenger mobile NFC, and physical hardware. The public demo uses synthetic data.",
  context: "Cathay Hackathon · Team project",
  origin: "cathay-hackathon",
  cover: { src: "/projects/baggage-recovery-copilot/hardware/smarttag-prototype.webp", width: 768, height: 1024, position: "50% 40%", alt: "Physical SmartTag e-paper display, NFC board, and prototype wiring" },
  href: "/projects/baggage-recovery-copilot/",
  liveUrl: "https://cathay.haidangtrih.me/",
  status: "Static demo · Synthetic data",
  ctaLabel: "Open prototype demo",
};

export const PROJECT_REFERENCES = [AI_MMI_PROJECT, CANDYYDATE_PROJECT, BAGGAGE_PROJECT];

type ProjectPreview = {
  slug: string;
  title: string;
  href: string;
  year: string;
  credit: string;
  category: string;
  summary: string;
  technical: string;
  evidence: [string, string];
  tags: string[];
  image: { src: string; width: number; height: number; alt: string };
};

function homepagePreview(slug: string, alt: string): ProjectPreview["image"] {
  return { src: `/projects/${slug}/covers/homepage-detail.webp`, width: 1280, height: 768, alt };
}

export const PROJECTS: ProjectPreview[] = [
  {
    slug: APPLYNK_PROJECT.slug, title: APPLYNK_PROJECT.title, href: APPLYNK_PROJECT.href,
    year: "2026",
    credit: "Independent product",
    category: "Applied AI / Full-stack Engineering",
    summary: "Discover academic and career opportunities in Vietnamese and English.",
    technical: "PostgreSQL-backed workers handle asynchronous processing, schema-guided LLM extraction, and semantic retrieval with human review.",
    evidence: ["7 worker roles", "768-d semantic retrieval"],
    tags: ["Applied AI", "Backend", "Data Engineering", "Full-stack"],
    image: {
      src: "/projects/applynk/covers/homepage-hero.png",
      width: 1052,
      height: 780,
      alt: "AppLynk homepage hero with the Explore opportunities button",
    },
  },
  {
    slug: CANDYYDATE_PROJECT.slug, title: CANDYYDATE_PROJECT.title, href: CANDYYDATE_PROJECT.href,
    year: "2026",
    credit: "Wealthskey project",
    category: "Full-stack Engineering / Events",
    summary: "Find and book in-person events as a member or guest.",
    technical: "Contributed React and TypeScript registration flows, Stripe payments, and PostgreSQL booking locks for the Events workstream.",
    evidence: ["Member + guest registration", "Stripe event payments"],
    tags: ["React", "TypeScript", "PostgreSQL", "Payments"],
    image: homepagePreview(CANDYYDATE_PROJECT.slug, "Candyydate public homepage and join options"),
  },
  {
    slug: DEEPFLOOD_PROJECT.slug, title: DEEPFLOOD_PROJECT.title, href: DEEPFLOOD_PROJECT.href,
    year: "2025–2026",
    credit: "Research project",
    category: "Time-series ML / Research Engineering",
    summary: "Same-day streamflow estimates for Vietnam’s Long Dai basin.",
    technical: "Independently extended a SEAS team prototype with hydrological features, Conv1D, BiLSTM, and temporal attention. Results use chronological validation.",
    evidence: ["52.6% lower RMSE vs. persistence", "NSE 0.726"],
    tags: ["Machine Learning", "Time Series", "Research", "Evaluation"],
    image: homepagePreview(DEEPFLOOD_PROJECT.slug, "DeepFlood observed and predicted streamflow chart for the validation period"),
  },
  {
    slug: BAGGAGE_PROJECT.slug, title: BAGGAGE_PROJECT.title, href: BAGGAGE_PROJECT.href,
    year: "2026",
    credit: "Hackathon team project",
    category: "Enterprise Systems / Operational Analytics",
    summary: "Helps ground staff investigate at-risk baggage transfers.",
    technical: "Contributed staff flight investigation, recovery analytics, Copilot integration, and Android NFC pairing. The public demo uses synthetic data.",
    evidence: ["Enterprise workflows", "Operational analytics"],
    tags: ["Enterprise Systems", "IoT", "Analytics"],
    image: {
      src: "/projects/baggage-recovery-copilot/covers/operations-performance.png",
      width: 1905,
      height: 963,
      alt: "Cathay hackathon demo showing the baggage recovery funnel, performance chart, and risk breakdown with synthetic data",
    },
  },
  {
    slug: AI_MMI_PROJECT.slug, title: AI_MMI_PROJECT.title, href: AI_MMI_PROJECT.href,
    year: "2026",
    credit: "Wealthskey project",
    category: "Applied AI / Commercial Engineering",
    summary: "Helps users explore study, work, and migration options overseas.",
    technical: "Contributed Laravel and MySQL engineering for commercial workflows, including visa-assistance checkout and server-side pricing.",
    evidence: ["Visa-assistance checkout", "Server-side pricing"],
    tags: ["Laravel", "MySQL", "Applied AI", "Payments"],
    image: homepagePreview(AI_MMI_PROJECT.slug, "AI-mmi public landing page for overseas study, work, and migration"),
  },
];
