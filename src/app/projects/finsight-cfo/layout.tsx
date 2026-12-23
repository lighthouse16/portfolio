import type { Metadata } from "next";
import { FINSIGHT_CASE } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: `${FINSIGHT_CASE.project.title} | Hai Dang Trinh`,
  description: FINSIGHT_CASE.lead,
  alternates: {
    canonical: `https://haidangtrih.me${FINSIGHT_CASE.project.href}`,
    types: {
      "text/markdown": "/projects/finsight-cfo.md",
    },
  },
  openGraph: {
    title: FINSIGHT_CASE.project.title,
    description: FINSIGHT_CASE.lead,
    url: `https://haidangtrih.me${FINSIGHT_CASE.project.href}`,
    type: "article",
  },
};

export default function FinSightLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
