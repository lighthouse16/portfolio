"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import LineSidebar from "@/components/LineSidebar";
import { GitHubIcon } from "@/components/GitHubIcon";
import { SplitReveal } from "@/components/SplitReveal";
import TechStack from "@/components/TechStack";
import { DEEPFLOOD_PROJECT } from "@/data/projects";
import ValidationChart from "./ValidationChart";
import DeepFloodArchitectureDiagram from "./DeepFloodArchitectureDiagram";
import shared from "./DeepFlood.module.css";
import styles from "@/app/projects/applynk/AppLynk.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SOURCE_URL = "https://github.com/lighthouse16/deepflood";

const DECISIONS = [
  {
    title: "Time-aware features & validation",
    detail:
      "Engineered lagged streamflow, multi-scale rainfall and seasonal features using a chronological 70/30 split and training-only scaling to control data leakage.",
    evidenceLinks: [
      { label: "Feature pipeline", href: `${SOURCE_URL}/blob/main/scripts/pipeline.py` },
      { label: "Pipeline tests", href: `${SOURCE_URL}/blob/main/scripts/test_pipeline.py` },
    ],
  },
  {
    title: "Peak-sensitive sequence modeling",
    detail:
      "Combined Conv1D, BiLSTM and temporal attention with magnitude-weighted training to emphasize large flow events.",
    evidenceLinks: [
      { label: "Training script", href: `${SOURCE_URL}/blob/main/scripts/train_longdai_v3.py` },
      { label: "Inference script", href: `${SOURCE_URL}/blob/main/scripts/generate_predictions_v3.py` },
    ],
  },
];

const EVALUATION_LINKS = [
  { label: "Evaluation script", href: `${SOURCE_URL}/blob/main/scripts/evaluate_model.py` },
  { label: "Evaluation report", href: `${SOURCE_URL}/blob/main/frontend/data/evaluation_report.json` },
  { label: "Validation CSV", href: `${SOURCE_URL}/blob/main/frontend/data/model_comparison_data.csv` },
];

const sections = [
  { label: "Research & approach", id: "problem" },
  { label: "Modeling & validation", id: "data-method" },
  { label: "Validation results", id: "results" },
  { label: "Architecture", id: "system" },
];

export default function DeepFloodCaseStudy() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openDecisions, setOpenDecisions] = useState<number[]>([0]);

  const toggleDecision = (index: number) => {
    setOpenDecisions((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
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
    { scope: pageRef },
  );

  return (
    <div ref={pageRef} className={shared.page}>
      <div className={`container ${shared.gridContainer} ${styles.appLynkGrid}`}>
        <article className={`${shared.mainContent} ${styles.content}`}>
          <header className={styles.hero}>
            <Link href="/#experience" prefetch={false} className={shared.backLink}>
              <ArrowLeft size={16} aria-hidden="true" /> Back
            </Link>
            <h1>DeepFlood</h1>
            <p className={styles.lead}>
              Time-series machine learning for same-day river flow estimation, with a focus on
              extreme events.
            </p>
            <p className={styles.meta}>
              SEAS 2025 · Independently extended from a team prototype
            </p>
            <div className={styles.actions}>
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noreferrer"
                className={styles.primary}
              >
                <GitHubIcon size={15} /> View source code
              </a>
              <a
                href={DEEPFLOOD_PROJECT.liveUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.secondary}
              >
                <ArrowUpRight size={14} aria-hidden="true" /> {DEEPFLOOD_PROJECT.ctaLabel}
              </a>
            </div>
            <TechStack items={["Python", "TensorFlow", "Keras", "Pandas", "Scikit-learn"]} />
          </header>

          {/* Research & approach (preserving legacy anchors #origin & #problem & #artifact) */}
          <section aria-labelledby="problem" data-cs-reveal>
            <span id="origin" className={styles.anchorAlias} aria-hidden="true" />
            <span id="artifact" className={styles.anchorAlias} aria-hidden="true" />
            <h2 id="problem">
              <a href="#problem" className={shared.headingAnchor} aria-label="Link to Research & approach">
                link
              </a>
              Research &amp; approach
            </h2>
            <div className={styles.productLayout}>
              <div className={styles.productContext}>
                <div className={styles.panel}>
                  <h3>The challenge</h3>
                  <SplitReveal text="Rare river-flow surges are difficult to model because ordinary-flow days dominate training data, and careless time-series splits can leak future information." />
                </div>
                <div className={styles.panel}>
                  <h3>My extension</h3>
                  <SplitReveal text="I independently extended the original SEAS team prototype for the Long Đại basin, refining its temporal pipeline, sequence model and chronological evaluation. The model uses same-day weather and streamflow observations through the previous day." />
                </div>
              </div>
              <div>
                <figure className={styles.gallery}>
                  <a
                    href={DEEPFLOOD_PROJECT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open DeepFlood evaluation dashboard (opens in a new tab)"
                  >
                    <Image
                      src="/projects/deepflood/covers/streamflow-evaluation.webp"
                      width={1023}
                      height={682}
                      alt="DeepFlood precomputed streamflow evaluation dashboard"
                      sizes="(max-width: 1040px) 100vw, 36rem"
                    />
                  </a>
                  <figcaption>
                    Published evaluation dashboard displaying precomputed predictions and baseline
                    comparisons.
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* Modeling & validation accordion (preserving legacy anchors #data-method, #refinement, #validation) */}
          <section aria-labelledby="data-method" data-cs-reveal>
            <span id="refinement" className={styles.anchorAlias} aria-hidden="true" />
            <span id="validation" className={styles.anchorAlias} aria-hidden="true" />
            <h2 id="data-method">
              <a href="#data-method" className={shared.headingAnchor} aria-label="Link to Modeling & validation">
                link
              </a>
              Modeling &amp; validation
            </h2>
            <div className={styles.accordion}>
              {DECISIONS.map(({ title, detail, evidenceLinks }, index) => {
                const isOpen = openDecisions.includes(index);
                const panelId = `df-decision-panel-${index}`;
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
                        <span className={styles.evidenceLinks}>
                          <span className={styles.evidenceLabel}>Evidence:</span>{" "}
                          {evidenceLinks.map((link, linkIndex) => (
                            <span key={link.href}>
                              <a
                                className={styles.evidenceLinkInline}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {link.label}
                              </a>
                              {linkIndex < evidenceLinks.length - 1 ? " · " : ""}
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Evaluation visual (preserving legacy anchors #results, #interpretation, #limitations) */}
          <section aria-labelledby="results" data-cs-reveal>
            <span id="interpretation" className={styles.anchorAlias} aria-hidden="true" />
            <span id="limitations" className={styles.anchorAlias} aria-hidden="true" />
            <h2 id="results">
              <a href="#results" className={shared.headingAnchor} aria-label="Link to Validation results">
                link
              </a>
              Validation results
            </h2>
            <p
              style={{
                fontFamily: "var(--font-google)",
                fontSize: "clamp(1.35rem, 2.8vw, 1.85rem)",
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
                marginTop: "6px",
              }}
            >
              52.6% lower RMSE
            </p>
            <p style={{ marginTop: "6px", color: "var(--ink)", fontSize: "0.95rem" }}>
              Compared with a previous-day persistence baseline across 107 chronological validation
              days.
            </p>
            <p
              style={{
                marginTop: "4px",
                color: "var(--muted)",
                fontSize: "0.9rem",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              DeepFlood 148.1 m³/s · Persistence 312.8 m³/s.
            </p>
            <p className={styles.meta} style={{ marginTop: "4px" }}>
              MAE remained slightly higher (130.8 vs 126.9 m³/s). This validation period was used
              for model selection.
            </p>
            <ValidationChart />
            <span className={styles.evidenceLinks} style={{ marginTop: "12px" }}>
              <span className={styles.evidenceLabel}>Evidence:</span>{" "}
              {EVALUATION_LINKS.map((link, linkIndex) => (
                <span key={link.href}>
                  <a
                    className={styles.evidenceLinkInline}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                  {linkIndex < EVALUATION_LINKS.length - 1 ? " · " : ""}
                </span>
              ))}
            </span>
          </section>

          {/* Architecture diagram */}
          <section aria-labelledby="system" data-cs-reveal>
            <h2 id="system">
              <a href="#system" className={shared.headingAnchor} aria-label="Link to Architecture">
                link
              </a>
              Architecture
            </h2>
            <DeepFloodArchitectureDiagram />
          </section>
        </article>

        <aside className={`${shared.sidebar} ${styles.sidebar}`} aria-label="Table of contents">
          <div className={shared.tocHeader}>On This Page</div>
          <LineSidebar
            items={sections.map(({ label }) => label)}
            accentColor="var(--ink)"
            textColor="var(--muted)"
            markerColor="var(--line)"
            showIndex={false}
            itemGap={12}
            fontSize={0.85}
            markerLength={36}
            maxShift={12}
            onItemClick={(index) =>
              document.getElementById(sections[index].id)?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          />
        </aside>
      </div>
    </div>
  );
}
