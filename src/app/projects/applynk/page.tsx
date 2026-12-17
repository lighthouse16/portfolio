"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChartNoAxesColumnIncreasing, Database, Layers, Lightbulb, Monitor, Search, Target, Users } from "lucide-react";
import LineSidebar from "@/components/LineSidebar";
import { APPLYNK_METRICS, APPLYNK_PROJECT } from "@/data/projects";
import shared from "../deepflood/DeepFlood.module.css";
import styles from "./AppLynk.module.css";

const sections = [
  { label: "Context & solution", id: "context" },
  { label: "Results", id: "results" },
  { label: "System", id: "system" },
  { label: "Pipeline", id: "pipeline" },
  { label: "Product", id: "product" },
  { label: "Reliability", id: "reliability" },
  { label: "Decisions", id: "decisions" },
  { label: "Ownership", id: "ownership" },
];

const screenshots = [
  { src: "/projects/applynk/covers/homepage-hero.png", width: 1052, height: 780, label: "Discovery homepage" },
  { src: "/projects/applynk/covers/discovery-desktop.webp", width: 1023, height: 682, label: "Opportunity listings" },
  { src: "/projects/applynk/covers/opportunity-detail.webp", width: 1023, height: 682, label: "Opportunity detail" },
  { src: "/projects/applynk/covers/search-results.webp", width: 1023, height: 682, label: "Filtered search" },
];

const stack = [
  { name: "Next.js", icon: "nextdotjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Python", icon: "python" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "pgvector", icon: null },
  { name: "Docker", icon: "docker" },
  { name: "GitHub Actions", icon: "githubactions" },
];
const architecture = [
  { title: "Sources", detail: "Websites, posts and PDFs", Icon: Layers },
  { title: "Ingestion", detail: "Raw records and provenance", Icon: Database },
  { title: "Processing", detail: "Filter, extract and validate", Icon: Search },
  { title: "AppLynk", detail: "Search and discover", Icon: Monitor },
];
const contributions = [
  ["System design", "Separated raw source evidence from validated, published opportunities."],
  ["Full-stack development", "Built the bilingual application, discovery interface and structured filters."],
  ["Data pipeline", "Automated ingestion, relevance filtering, duplicate control and normalization."],
  ["AI integration", "Built schema-constrained extraction and combined semantic retrieval with SQL filters."],
  ["Delivery", "Built deployment automation and PostgreSQL-backed worker coordination."],
];

/** Renders the AppLynk case study with the original portfolio sidebar. */
export default function AppLynkCaseStudy() {
  const metrics = APPLYNK_METRICS;
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const { label, ...image } = screenshots[activeScreenshot];
  return (
    <div className={shared.page}>
      <div className={`container ${shared.gridContainer}`}>
        <article className={`${shared.mainContent} ${styles.content}`}>
          <header className={styles.hero}>
            <Link target="_blank" rel="noopener noreferrer" href="/#projects" prefetch={false} className={shared.backLink}>
              <ArrowLeft size={16} aria-hidden="true" /> Back
            </Link>
            <h1>AppLynk</h1>
            <p className={styles.lead}>A bilingual platform for discovering academic, career and exchange opportunities.</p>
            <p className={styles.meta}>Full-stack · Data Engineering · LLM Integration</p>
            <div className={styles.actions}>
              <a href={APPLYNK_PROJECT.liveUrl} target="_blank" rel="noreferrer" className={styles.primary}>
                <ArrowUpRight size={14} aria-hidden="true" /> Live Website
              </a>
              <a target="_blank" rel="noopener noreferrer" href="#system" className={styles.secondary}><ArrowDown size={16} aria-hidden="true" /> View architecture</a>
            </div>
          </header>

          <section className={styles.results} aria-labelledby="results">
            <h2 id="results"><a target="_blank" rel="noopener noreferrer" href="#results" className={shared.headingAnchor}>link</a>Results</h2>
            <p className={styles.meta}>{metrics.reportingPeriod} · {metrics.source}</p>
            <div className={styles.metricsGrid}>
              {[
                { value: metrics.uniqueVisitors, label: "Unique visitors", Icon: Users },
                { value: metrics.pageviews, label: "Pageviews", Icon: ChartNoAxesColumnIncreasing },
              ].map(({ value, label, Icon }) => (
                <div key={label} className={styles.metric}>
                  <Icon size={22} aria-hidden="true" />
                  <div><strong>{value}</strong><span>{label}</span></div>
                </div>
              ))}
            </div>
            <p className={styles.meta}>{metrics.secondaryNote}</p>
          </section>

          <section aria-labelledby="product">
            <h2 id="product"><a target="_blank" rel="noopener noreferrer" href="#product" className={shared.headingAnchor}>link</a>Product</h2>
            <p>Browse opportunities, refine the search and review the details before applying.</p>
            <figure className={styles.gallery} id="applynk-screenshots">
              <a href={image.src} target="_blank" rel="noreferrer" aria-label={`Open full-size ${label.toLowerCase()} screenshot`}>
                <Image {...image} alt={`AppLynk ${label.toLowerCase()}`} sizes="(max-width: 1040px) 100vw, 75vw" />
              </a>
              <figcaption aria-live="polite">{label}</figcaption>
            </figure>
            <div className={styles.galleryControls} role="group" aria-label="Product screenshots">
              {screenshots.map(({ label }, index) => (
                <button
                  key={label}
                  type="button"
                  aria-label={`Show ${label.toLowerCase()}`}
                  aria-controls="applynk-screenshots"
                  aria-pressed={activeScreenshot === index}
                  onClick={() => setActiveScreenshot(index)}
                />
              ))}
            </div>
          </section>

          <section aria-labelledby="context">
            <h2 id="context"><a target="_blank" rel="noopener noreferrer" href="#context" className={shared.headingAnchor}>link</a>Context &amp; solution</h2>
            <p>Finding an opportunity often depends on seeing the right announcement before its deadline.</p>
            <div className={styles.pair}>
              <div className={styles.panel}>
                <h3><Target size={18} aria-hidden="true" /> The problem</h3>
                <p>Scholarships, internships and competitions are scattered across websites, social posts and PDFs. Deadlines can be buried in prose, and the same announcement can appear in several places.</p>
              </div>
              <div className={`${styles.panel} ${styles.accent}`}>
                <h3><Search size={18} aria-hidden="true" /> The solution</h3>
                <p>AppLynk turns fragmented announcements into structured records and combines semantic search with explicit filters for criteria such as deadlines and eligibility.</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="tech-stack">
            <h2 id="tech-stack"><a target="_blank" rel="noopener noreferrer" href="#tech-stack" className={shared.headingAnchor}>link</a>Tech stack</h2>
            <ul className={styles.stack} role="list">
              {stack.map(({ name, icon }) => (
                <li key={name}>
                  {icon && <Image src={`/icons/tech/${icon}.svg`} alt="" width={16} height={16} />}
                  {name}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="system">
            <h2 id="system"><a target="_blank" rel="noopener noreferrer" href="#system" className={shared.headingAnchor}>link</a>Architecture</h2>
            <p>Raw crawler output is evidence, not product content. Only validated records enter the published dataset and search index.</p>
            <ol className={styles.flow} role="list">
              {architecture.map(({ title, detail, Icon }, index) => (
                <li key={title}>
                  <Icon size={18} aria-hidden="true" />
                  <div><strong>{title}</strong><span>{detail}</span></div>
                  {index < architecture.length - 1 && <ArrowRight className={styles.flowArrow} size={16} aria-hidden="true" />}
                </li>
              ))}
            </ol>
            <div className={styles.pair}>
              <div className={styles.panel}>
                <h3 id="pipeline">Pipeline</h3>
                <p>TF-IDF and MinHash LSH screen raw records before LLM extraction. Validated records feed PostgreSQL filters and a 768-dimensional pgvector index.</p>
              </div>
              <div className={styles.panel}>
                <h3 id="reliability">Reliability</h3>
                <p>Seven asynchronous worker roles coordinate through PostgreSQL leases and heartbeats. Stale leases are released so another worker can reclaim abandoned tasks.</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="ownership">
            <h2 id="ownership"><a target="_blank" rel="noopener noreferrer" href="#ownership" className={shared.headingAnchor}>link</a>My contribution</h2>
            <p>Independent end-to-end build, from product design to deployment automation.</p>
            <dl className={styles.contributions}>
              {contributions.map(([area, description]) => (
                <div key={area}><dt>{area}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="decisions">
            <h2 id="decisions"><a target="_blank" rel="noopener noreferrer" href="#decisions" className={shared.headingAnchor}>link</a>Lessons &amp; next steps</h2>
            <div className={styles.pair}>
              <div className={styles.panel}>
                <h3><Lightbulb size={18} aria-hidden="true" /> Key takeaways</h3>
                <ul>
                  <li>Filter obvious noise before running inference.</li>
                  <li>Retain source provenance and validate before publishing.</li>
                  <li>Keep semantic relevance distinct from strict eligibility filters.</li>
                </ul>
              </div>
              <div className={`${styles.panel} ${styles.accent}`}>
                <h3><ArrowUpRight size={18} aria-hidden="true" /> Next steps</h3>
                <ul>
                  <li>Broaden source coverage without weakening validation.</li>
                  <li>Revisit task coordination if throughput outgrows PostgreSQL.</li>
                </ul>
              </div>
            </div>
          </section>

        </article>

        <aside className={`${shared.sidebar} ${styles.sidebar}`} aria-label="Table of contents">
          <div className={shared.tocHeader}>On This Page</div>
          <LineSidebar items={sections.map(({ label }) => label)} accentColor="var(--ink)" textColor="var(--muted)" markerColor="var(--line)" showIndex={false} itemGap={12} fontSize={0.85} onItemClick={(index) => document.getElementById(sections[index].id)?.scrollIntoView({ behavior: "smooth" })} />
        </aside>
      </div>
    </div>
  );
}
