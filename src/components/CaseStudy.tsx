"use client";

import { useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Database, Layers, Monitor, Search, Target } from "lucide-react";
import LineSidebar from "@/components/LineSidebar";
import { GitHubIcon } from "@/components/GitHubIcon";
import { SplitReveal } from "@/components/SplitReveal";
import TechStack from "@/components/TechStack";
import type { CaseStudyData } from "@/data/caseStudies";
import shared from "@/app/projects/deepflood/DeepFlood.module.css";
import styles from "@/app/projects/applynk/AppLynk.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stageIcons = [Layers, Database, Search, Monitor];

function Heading({ id, children }: { id: string; children: string }) {
  return <h2 id={id}><a href={`#${id}`} className={shared.headingAnchor} aria-label={`Link to ${children}`}>link</a>{children}</h2>;
}

export default function CaseStudy({ data, architectureDiagrams }: { data: CaseStudyData; architectureDiagrams?: ReactNode }) {
  const { project, results, product, context, engineering, architecture, stack, links } = data;
  const { stages } = architecture;
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [openDecisions, setOpenDecisions] = useState<number[]>([0]);

  const toggleDecision = (index: number) => {
    setOpenDecisions((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.batch("[data-cs-reveal]", {
          onEnter: (els) => {
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
              overwrite: true,
            });
          },
          start: "top 92%",
          once: true,
        });
        gsap.set("[data-cs-reveal]", { opacity: 0, y: 20 });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );
  const screenshots = product?.screenshots ?? [];
  const image = screenshots[activeScreenshot];
  const contextHeading = context.heading ?? "Context & solution";
  const architectureHeading = architecture.heading ?? "Architecture";
  const engineeringAnchor = engineering.anchor ?? "ownership";
  const architectureAnchor = architecture.anchor ?? "system";
  const contextInProduct = product && context.inProduct;
  const sections = [
    ...(results ? [{ label: "Results", id: "results" }] : []),
    ...(product ? [{ label: "Product", id: "product" }] : []),
    ...(!contextInProduct ? [{ label: contextHeading, id: "context" }] : []),
    { label: engineering.heading, id: engineeringAnchor },
    { label: architectureHeading, id: architectureAnchor },
  ];
  const contextDetails = context.solution ? (
    <div className={contextInProduct ? styles.productContext : styles.pair}>
      <div className={styles.panel}>
        <h3>{!contextInProduct && <Target size={18} aria-hidden="true" />} The problem</h3>
        <SplitReveal text={context.problem} />
      </div>
      <div className={contextInProduct ? styles.panel : `${styles.panel} ${styles.accent}`}>
        <h3>{!contextInProduct && <Search size={18} aria-hidden="true" />} The solution</h3>
        <SplitReveal text={context.solution} />
      </div>
    </div>
  ) : <SplitReveal text={context.problem} />;

  return (
    <div ref={pageRef} className={shared.page}>
      <div className={`container ${shared.gridContainer}${architectureDiagrams ? ` ${styles.appLynkGrid}` : ""}`}>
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
                {project.liveUrl.includes("github.com") ? (
                  <GitHubIcon size={15} />
                ) : (
                  <ArrowUpRight size={14} aria-hidden="true" />
                )}{" "}
                {project.ctaLabel}
              </a>
              <a
                href={data.secondaryAction?.href ?? `#${architectureAnchor}`}
                target={data.secondaryAction?.href.startsWith("http") ? "_blank" : undefined}
                rel={data.secondaryAction?.href.startsWith("http") ? "noreferrer" : undefined}
                className={styles.secondary}
              >
                {data.secondaryAction?.href.includes("github.com") ? (
                  <GitHubIcon size={15} />
                ) : data.secondaryAction?.href.startsWith("http") ? (
                  <ArrowUpRight size={14} aria-hidden="true" />
                ) : (
                  <ArrowDown size={16} aria-hidden="true" />
                )}{" "}
                {data.secondaryAction?.label ?? (architecture.heading ? "View system" : "View architecture")}
              </a>
            </div>
            <TechStack items={stack} />
          </header>

          {results && (
            <section className={styles.results} aria-labelledby="results" data-cs-reveal>
              <Heading id="results">Results</Heading>
              <div className={results.items.length >= 4 ? `${styles.metricsGrid} ${styles.snapshotGrid}` : styles.metricsGrid}>
                {results.items.map(({ value, label, detail }) => (
                  <div key={label} className={styles.metric}>
                    <div><strong>{value}</strong><span>{label}</span>{detail && <span>{detail}</span>}</div>
                  </div>
                ))}
              </div>
              {results.dates && <p className={styles.meta}>{results.dates}</p>}
              {results.note && <p className={styles.resultNote}>{results.note}</p>}
              {results.link && (
                <a
                  href={results.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.evidenceLink} ${styles.resultLink}`}
                >
                  {results.link.label} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </section>
          )}

          {product && (
            <section aria-labelledby="product" data-cs-reveal>
              <Heading id="product">Product</Heading>
              {product.intro && <p className={styles.meta}>{product.intro}</p>}
              <div className={contextInProduct ? styles.productLayout : undefined}>
                {contextInProduct && <div id="context" className={styles.anchorAlias}>{contextDetails}</div>}
                {image && (
                  <div>
                    <figure
                      className={`${styles.gallery}${image.height > image.width ? ` ${styles.galleryPortraitFrame}` : ""}`}
                      id={`${project.slug}-screenshots`}
                    >
                      <a href={project.slug === "applynk" ? project.liveUrl : image.src}
                        target={project.slug === "applynk" ? "_blank" : undefined}
                        rel={project.slug === "applynk" ? "noreferrer" : undefined}
                        className={image.height > image.width ? styles.galleryPortraitLink : undefined}
                        aria-label={project.slug === "applynk" ? "Visit AppLynk website (opens in a new tab)" : "Open full-size product screenshot"}>
                        <Image
                          src={image.src}
                          width={image.width}
                          height={image.height}
                          alt={image.label}
                          className={image.height > image.width ? styles.galleryPortrait : undefined}
                          sizes={image.height > image.width ? "(max-width: 640px) 18rem, 18rem" : "(max-width: 1040px) 100vw, 36rem"}
                        />
                      </a>
                      <figcaption aria-live="polite">{image.label}</figcaption>
                    </figure>
                    {screenshots.length > 1 && (
                      <div className={styles.galleryControls} role="group" aria-label="Product screenshots">
                        {screenshots.some((item) => item.shortLabel) ? (
                          <div className={styles.galleryPill}>
                            {screenshots.map(({ label, shortLabel }, index) => (
                              <button
                                key={label}
                                type="button"
                                className={styles.galleryTab}
                                aria-controls={`${project.slug}-screenshots`}
                                aria-pressed={activeScreenshot === index}
                                onClick={() => setActiveScreenshot(index)}
                              >
                                {shortLabel ?? label}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className={styles.galleryPill}>
                            <button
                              type="button"
                              aria-label="Previous screenshot"
                              aria-controls={`${project.slug}-screenshots`}
                              disabled={activeScreenshot === 0}
                              onClick={() => setActiveScreenshot((index) => Math.max(0, index - 1))}
                            >
                              <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next screenshot"
                              aria-controls={`${project.slug}-screenshots`}
                              disabled={activeScreenshot === screenshots.length - 1}
                              onClick={() => setActiveScreenshot((index) => Math.min(screenshots.length - 1, index + 1))}
                            >
                              <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {product.items && (
                <div className={styles.pair}>
                  {product.items.map(({ title, detail }) => <div key={title} className={styles.panel}><h3>{title}</h3><p>{detail}</p></div>)}
                </div>
              )}
            </section>
          )}

          {!contextInProduct && (
            <section aria-labelledby="context">
              <Heading id="context">{contextHeading}</Heading>
              {contextDetails}
            </section>
          )}

          <section aria-labelledby={engineeringAnchor} data-cs-reveal>
            {architectureDiagrams && <span id="decisions" className={styles.anchorAlias} aria-hidden="true" />}
            {engineeringAnchor !== "ownership" && <span id="ownership" className={styles.anchorAlias} aria-hidden="true" />}
            <Heading id={engineeringAnchor}>{engineering.heading}</Heading>
            <SplitReveal text={engineering.intro} />
            <div className={styles.accordion}>
              {engineering.items.map(({ title, detail, evidence, evidenceLinks }, index) => {
                const references = evidenceLinks && evidenceLinks.length > 0 && (
                  <span className={styles.evidenceLinks}>
                    <span className={styles.evidenceLabel}>Evidence:</span>{" "}
                    {evidenceLinks.map((link, linkIndex) => (
                      <span key={`${link.href}-${link.label}`}>
                        <a
                          className={styles.evidenceLinkInline}
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        >
                          {link.label}
                        </a>
                        {linkIndex < evidenceLinks.length - 1 ? " · " : ""}
                      </span>
                    ))}
                  </span>
                );
                const evidenceLink = evidence && (
                  <a className={styles.accordionLink} href={evidence.href}>
                    <span>{evidence.label}</span>
                    <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                );
                const isOpen = openDecisions.includes(index);
                const panelId = `decision-panel-${index}`;
                return (
                  <div key={title} className={styles.accordionItem}>
                    <button
                      type="button"
                      className={styles.accordionTrigger}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleDecision(index)}
                    >
                      <span className={styles.accordionTitle}>{title}</span>
                      <span
                        className={`${styles.accordionChevron}${isOpen ? ` ${styles.accordionChevronOpen}` : ""}`}
                        aria-hidden="true"
                      >
                        <ChevronDown size={16} strokeWidth={1.75} />
                      </span>
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      className={`${styles.accordionPanel}${isOpen ? ` ${styles.accordionPanelOpen}` : ""}`}
                    >
                      <div className={styles.accordionInner}>
                        <p className={styles.accordionDetail}>{detail}</p>
                        {evidenceLink}
                        {references}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby={architectureAnchor} data-cs-reveal>
            {architectureAnchor !== "system" && <span id="system" className={styles.anchorAlias} aria-hidden="true" />}
            <Heading id={architectureAnchor}>{architectureHeading}</Heading>
            {architecture.explanation && <SplitReveal text={architecture.explanation} />}
            {architectureDiagrams}
            {stages && <ol className={styles.flow} aria-label="System stages">
              {stages.map(({ title, detail }, index) => {
                const Icon = stageIcons[index % stageIcons.length];
                return (
                  <li key={title}>
                    <Icon size={18} aria-hidden="true" />
                    <div><strong>{title}</strong><span>{detail}</span></div>
                    {index < stages.length - 1 && <ArrowRight className={styles.flowArrow} size={16} aria-hidden="true" />}
                  </li>
                );
              })}
            </ol>}
            {architecture.branch && <p className={styles.branch}>{architecture.branch}</p>}
            {architecture.notes && (
              <div className={styles.pair}>
                {architecture.notes.map(({ title, detail }) => (
                  <div key={title} className={styles.panel}>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                ))}
              </div>
            )}
            {links && (
              <ul className={styles.sourceLinks} aria-label="Source code">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {href.includes("github.com") && <GitHubIcon size={14} />}
                      {label}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {data.endNav && (
            <nav className={styles.endNav} aria-label="Project navigation">
              <Link href={data.endNav.allHref} prefetch={false} className={styles.endNavLink}>
                <ArrowLeft size={16} aria-hidden="true" /> {data.endNav.allLabel}
              </Link>
              <Link href={data.endNav.nextHref} prefetch={false} className={styles.endNavLink}>
                {data.endNav.nextLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </nav>
          )}
        </article>

        <aside className={`${shared.sidebar} ${styles.sidebar}`} aria-label="Table of contents">
          <div className={shared.tocHeader}>On This Page</div>
          <LineSidebar items={sections.map(({ label }) => label)} accentColor="var(--ink)" textColor="var(--muted)"
            markerColor="var(--line)" showIndex={false} itemGap={12} fontSize={0.85}
            markerLength={architectureDiagrams ? 36 : 60}
            maxShift={architectureDiagrams ? 12 : 30}
            onItemClick={(index) => document.getElementById(sections[index].id)?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            })} />
        </aside>
      </div>
    </div>
  );
}
