import type { Metadata } from "next";
import { CANDYYDATE_CASE } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: `${CANDYYDATE_CASE.project.title} | Hai Dang Trinh`,
  description: CANDYYDATE_CASE.lead,
  alternates: {
    canonical: `https://haidangtrih.me${CANDYYDATE_CASE.project.href}`,
    types: {
      "text/markdown": "/projects/candyydate.md",
    },
  },
  openGraph: {
    title: CANDYYDATE_CASE.project.title,
    description: CANDYYDATE_CASE.lead,
    url: `https://haidangtrih.me${CANDYYDATE_CASE.project.href}`,
    type: "article",
  },
};

export default function CandyydateLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
