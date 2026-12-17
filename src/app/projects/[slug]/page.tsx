import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECT_REFERENCES } from "@/data/projects";
import styles from "@/components/Projects.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_REFERENCES.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = PROJECT_REFERENCES.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  return {
    title: `${project.title} | Hai Dang Trinh`,
    description: project.subtitle,
    alternates: { canonical: `https://haidangtrih.me${project.href}` },
  };
}

export default async function ProjectReference({ params }: Props) {
  const { title, context, cover, cardDescription, ctaLabel, liveUrl, status } = await getProject(params);
  return (
    <main className={`container ${styles.reference}`}>
      <Link target="_blank" rel="noopener noreferrer" href="/#projects" prefetch={false} className={styles.referenceLink}><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <p className="eyebrow">Project reference</p>
      <h1>{title}</h1>
      <p className={styles.referenceContext}>{context}</p>
      <p>{cardDescription}</p>
      <p className={styles.referenceContext}>Full portfolio case study not yet published.</p>
      <a className={styles.referenceLink} href={liveUrl} target="_blank" rel="noreferrer">{ctaLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>
      <figure>
        <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} />
        <figcaption>{status}</figcaption>
      </figure>
    </main>
  );
}
