import type { Metadata } from "next";
import { AI_MMI_CASE } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: `${AI_MMI_CASE.project.title} | Hai Dang Trinh`,
  description: AI_MMI_CASE.lead,
  alternates: {
    canonical: `https://haidangtrih.me${AI_MMI_CASE.project.href}`,
    types: {
      "text/markdown": "/projects/ai-mmi.md",
    },
  },
  openGraph: {
    title: AI_MMI_CASE.project.title,
    description: AI_MMI_CASE.lead,
    url: `https://haidangtrih.me${AI_MMI_CASE.project.href}`,
    type: "article",
  },
};

export default function AiMmiLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
