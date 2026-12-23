import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AppLynk | Hai Dang Trinh",
  description:
    "How AppLynk turns scattered posts into a live opportunity catalogue with reliable pipelines and AI operations.",
  alternates: {
    canonical: "https://haidangtrih.me/projects/applynk/",
    types: {
      "text/markdown": "/projects/applynk.md",
    },
  },
  openGraph: {
    title: "AppLynk · Data & AI Engineering",
    description:
      "A full-stack case study in data ingestion, quality gates, recoverable workers and model usage monitoring.",
    url: "https://haidangtrih.me/projects/applynk/",
    type: "article",
  },
};

export default function AppLynkLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
