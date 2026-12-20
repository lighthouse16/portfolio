"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Database, Layers, Monitor, Search, Target } from "lucide-react";
import LineSidebar from "@/components/LineSidebar";
import type { CaseStudyData } from "@/data/caseStudies";
import { APPLYNK_METRICS } from "@/data/projects";
import shared from "@/app/projects/deepflood/DeepFlood.module.css";
import styles from "@/app/projects/applynk/AppLynk.module.css";

const stageIcons = [Layers, Database, Search, Monitor];

function Heading({ id, children }: { id: string; children: string }) {
  return <h2 id={id}><a href={`#${id}`} className={shared.headingAnchor} aria-label={`Link to ${children}`}>link</a>{children}</h2>;
}

function RawOutcomes() {
  const { rawAnnouncements, rejected, processed, ingestionPeriod } = APPLYNK_METRICS;
  const rejectionPct = (100 * rejected / rawAnnouncements).toFixed(1);
  const processedPct = (100 * processed / rawAnnouncements).toFixed(1);
  return (
    <figure className={styles.outcomes}>
      <figcaption><strong>Raw record outcomes</strong><span>{ingestionPeriod}</span></figcaption>
      <div className={styles.outcomeBar} role="img" aria-label={`${rejectionPct}% rejected, ${processedPct}% processed`}>
        <span style={{ width: `${rejectionPct}%` }} />
        <span style={{ width: `${processedPct}%` }} />
      </div>
      <div className={styles.outcomeLabels}>
        <span><strong>{rejected.toLocaleString("en-US")}</strong> rejected · {rejectionPct}%</span>
        <span><strong>{processed.toLocaleString("en-US")}</strong> processed · {processedPct}%</span>
      </div>
    </figure>
  );
}

export default function CaseStudy({ data }: { data: CaseStudyData }) {
  const { project, results, product, context, engineering, architecture, stack, links } = data;
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const screenshots = product?.screenshots ?? [];
  const image = screenshots[activeScreenshot];
  const contextHeading = context.heading ?? "Context & solution";
  const architectureHeading = architecture.heading ?? "Architecture";
  const sections = [
    ...(results ? [{ label: "Results", id: "results" }] : []),
    ...(product ? [{ label: "Product", id: "product" }] : []),
    { label: contextHeading, id: "context" },
    { label: engineering.heading, id: "ownership" },
    { label: architectureHeading, id: "system" },
    { label: "Tech stack", id: "tech-stack" },
  ];
  const isAppLynk = project.slug === "applynk";

  return (
    <div className={shared.page}>
      <div className={`container ${shared.gridContainer}`}>
        <article className={`${shared.mainContent} ${styles.content}`}>
          <header className={styles.hero}>
            <Link href={data.backHref ?? "/#projects"} prefetch={false} className={shared.backLink}>
              <ArrowLeft size={16} aria-hidden="true" /> Back
            </Link>
            <h1>{project.title}</h1>
            <p className={styles.lead}>{data.lead}</p>
            <p className={styles.meta}>{data.meta}</p>
            <div className={styles.actions}>
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.primary}>
                <ArrowUpRight size={14} aria-hidden="true" /> {project.ctaLabel}
              </a>
              <a href="#system" className={styles.secondary}><ArrowDown size={16} aria-hidden="true" /> {architecture.heading ? "View system" : "View architecture"}</a>
            </div>
          </header>

          {results && (
            <section className={styles.results} aria-labelledby="results">
              <Heading id="results">Results</Heading>
              <div className={styles.metricsGrid}>
                {results.items.map(({ value, label, detail }) => (
                  <div key={label} className={styles.metric}>
                    <div><strong>{value}</strong><span>{label}</span>{detail && <span>{detail}</span>}</div>
                  </div>
                ))}
              </div>
              {results.dates && <p className={styles.meta}>{results.dates}</p>}
              {results.note && <p className={styles.resultNote}>{results.note}</p>}
            </section>
          )}

          {product && (
            <section aria-labelledby="product">
              <Heading id="product">Product</Heading>
              {product.intro && <p className={styles.meta}>{product.intro}</p>}
              {image && (
                <>
                  <figure className={styles.gallery} id={`${project.slug}-screenshots`}>
                    <a href={image.src} aria-label="Open full-size product screenshot">
                      <Image src={image.src} width={image.width} height={image.height} alt={image.label} sizes="(max-width: 1040px) 100vw, 36rem" />
                    </a>
                    <figcaption aria-live="polite">{image.label}</figcaption>
                  </figure>
                  {screenshots.length > 1 && (
                    <div className={styles.galleryControls} role="group" aria-label="Product screenshots">
                      {screenshots.map(({ label }, index) => (
                        <button key={label} type="button" aria-label={`Show ${label}`}
                          aria-controls={`${project.slug}-screenshots`}
                          aria-pressed={activeScreenshot === index}
                          onClick={() => setActiveScreenshot(index)} />
                      ))}
                    </div>
                  )}
                </>
              )}
              {product.items && (
                <div className={styles.pair}>
                  {product.items.map(({ title, detail }) => <div key={title} className={styles.panel}><h3>{title}</h3><p>{detail}</p></div>)}
                </div>
              )}
            </section>
          )}

          <section aria-labelledby="context">
            <Heading id="context">{contextHeading}</Heading>
            {context.solution ? (
              <div className={styles.pair}>
                <div className={styles.panel}>
                  <h3><Target size={18} aria-hidden="true" /> The problem</h3>
                  <p>{context.problem}</p>
                </div>
                <div className={`${styles.panel} ${styles.accent}`}>
                  <h3><Search size={18} aria-hidden="true" /> The solution</h3>
                  <p>{context.solution}</p>
                </div>
              </div>
            ) : <p>{context.problem}</p>}
          </section>

          <section aria-labelledby="ownership">
            <Heading id="ownership">{engineering.heading}</Heading>
            <p>{engineering.intro}</p>
            <dl className={styles.contributions}>
              {engineering.items.map(({ title, detail }) => (
                <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="system">
            {isAppLynk && <span id="decisions" className={styles.anchorAlias} aria-hidden="true" />}
            <Heading id="system">{architectureHeading}</Heading>
            {architecture.explanation && <p>{architecture.explanation}</p>}
            <ol className={styles.flow} aria-label="System stages">
              {architecture.stages.map(({ title, detail }, index) => {
                const Icon = stageIcons[index % stageIcons.length];
                return (
                  <li key={title}>
                    <Icon size={18} aria-hidden="true" />
                    <div><strong>{title}</strong><span>{detail}</span></div>
                    {index < architecture.stages.length - 1 && <ArrowRight className={styles.flowArrow} size={16} aria-hidden="true" />}
                  </li>
                );
              })}
            </ol>
            {architecture.branch && <p className={styles.branch}>{architecture.branch}</p>}
            {architecture.notes && (
              <div className={styles.pair}>
                {architecture.notes.map(({ title, detail }, index) => (
                  <div key={title} className={styles.panel}>
                    <h3 id={isAppLynk ? (index === 0 ? "pipeline" : "reliability") : undefined}>{title}</h3>
                    <p>{detail}</p>
                  </div>
                ))}
              </div>
            )}
            {architecture.rawOutcomes && <RawOutcomes />}
            {links && (
              <ul className={styles.sourceLinks} aria-label="Source code">
                {links.map(({ label, href }) => (
                  <li key={href}><a href={href} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={12} aria-hidden="true" /></a></li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="tech-stack">
            <Heading id="tech-stack">Tech stack</Heading>
            <ul className={styles.stack} role="list">{stack.map((name) => <li key={name}>{name}</li>)}</ul>
          </section>
        </article>

        <aside className={`${shared.sidebar} ${styles.sidebar}`} aria-label="Table of contents">
          <div className={shared.tocHeader}>On This Page</div>
          <LineSidebar items={sections.map(({ label }) => label)} accentColor="var(--ink)" textColor="var(--muted)"
            markerColor="var(--line)" showIndex={false} itemGap={12} fontSize={0.85}
            onItemClick={(index) => document.getElementById(sections[index].id)?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            })} />
        </aside>
      </div>
    </div>
  );
}
