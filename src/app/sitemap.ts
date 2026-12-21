import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://haidangtrih.me";
const LAST_MODIFIED = new Date("2026-12-21T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0 },
    { path: "/contact/", priority: 0.8 },
    { path: "/projects/applynk/", priority: 0.9 },
    { path: "/projects/deepflood/", priority: 0.9 },
    { path: "/projects/ai-mmi/", priority: 0.8 },
    { path: "/projects/candyydate/", priority: 0.8 },
    { path: "/projects/baggage-recovery-copilot/", priority: 0.8 },
    { path: "/projects/finsight-cfo/", priority: 0.8 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority,
  }));
}
