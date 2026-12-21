import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import { REFERENCED_CASES } from "@/data/caseStudies";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(REFERENCED_CASES).map((slug) => ({ slug }));
}

async function getCase(params: Props["params"]) {
  const { slug } = await params;
  if (!Object.hasOwn(REFERENCED_CASES, slug)) notFound();
  return REFERENCED_CASES[slug];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, lead } = await getCase(params);
  return {
    title: `${project.title} | Hai Dang Trinh`,
    description: lead,
    alternates: { canonical: `https://haidangtrih.me${project.href}` },
    openGraph: { title: project.title, description: lead, url: `https://haidangtrih.me${project.href}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const data = await getCase(params);
  return <CaseStudy data={data} />;
}
