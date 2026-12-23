import type { Metadata } from "next";
import { BAGGAGE_CASE } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: `${BAGGAGE_CASE.project.title} | Hai Dang Trinh`,
  description: BAGGAGE_CASE.lead,
  alternates: {
    canonical: `https://haidangtrih.me${BAGGAGE_CASE.project.href}`,
    types: {
      "text/markdown": "/projects/baggage-recovery-copilot.md",
    },
  },
  openGraph: {
    title: BAGGAGE_CASE.project.title,
    description: BAGGAGE_CASE.lead,
    url: `https://haidangtrih.me${BAGGAGE_CASE.project.href}`,
    type: "article",
  },
};

export default function BaggageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
