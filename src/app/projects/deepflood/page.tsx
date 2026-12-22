"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft } from "lucide-react";
import LineSidebar from "@/components/LineSidebar";
import { GitHubIcon } from "@/components/GitHubIcon";
import TechStack from "@/components/TechStack";
import { DEEPFLOOD_PROJECT } from "@/data/projects";
import styles from "./DeepFlood.module.css";

gsap.registerPlugin(useGSAP);

const sections = [
  { label: "Problem", id: "problem" },
  { label: "Modelling & Evaluation", id: "data-method" },
  { label: "Results", id: "results" },
  { label: "Interpretation & limitations", id: "interpretation" },
  { label: "Evaluation dashboard", id: "artifact" },
];

export default function DeepFloodCaseStudy() {
  const reduceMotion = useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (reduceMotion) return;
    gsap.to(".reveal", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
    });
  }, { scope: pageRef });

  return (
    <div className={styles.page} ref={pageRef}>
      <div className={`container ${styles.gridContainer}`}>
        
        {/* Main Content Column */}
        <div className={styles.mainContent}>
          <Link href="/#experience" className={styles.backLink}>
            <ArrowLeft size={16} /> Back
          </Link>
          
          <header className={`${styles.header} reveal`}>
            <h1 className={styles.title}>
              DeepFlood
            </h1>
            <p className={styles.subtitle}>
              Same-day streamflow nowcasting for local extremes.
            </p>
            <div className={styles.metaRow}>
              <span>Time-Series ML · Quantitative Evaluation</span>
              <span className={styles.metaDot}>·</span>
              <span>SEAS 2025 team origin · Continued independently</span>
              <span className={styles.metaDot}>·</span>
              <span>{DEEPFLOOD_PROJECT.status}</span>
              <span className={styles.metaDot}>·</span>
              <a href={DEEPFLOOD_PROJECT.liveUrl} target="_blank" rel="noreferrer" className={styles.metaLink}>
                <span aria-hidden="true">↗</span> {DEEPFLOOD_PROJECT.ctaLabel.toLowerCase()}
              </a>
            </div>
            <TechStack items={["Python", "TensorFlow", "Keras", "Pandas", "Scikit-learn"]} />
          </header>

          <article className={styles.postProse}>
            <span id="origin" />
            <h2 id="problem" className="reveal">
              <a href="#problem" className={styles.headingAnchor}>link</a>Problem
            </h2>
            <p className="reveal">
              Extreme streamflow events are rare but can account for the largest practical forecasting errors. A model trained on ordinary flow may miss those peaks, and careless time-series validation can introduce future information.
            </p>

            <h2 id="data-method" className="reveal">
              <a href="#data-method" className={styles.headingAnchor}>link</a>Modelling &amp; Evaluation
            </h2>
            <p className="reveal">
              After the initial SEAS team prototype, I independently refined the Long Đại basin model and its evaluation.
            </p>
            <div className={`${styles.architectureStack} reveal`}>
              <div className={styles.architectureLayer}>
                <div className={styles.layerHeader}>Temporal features</div>
                <div className={styles.layerItems}>Seven-day inputs · weather observations · strictly lagged streamflow · rolling rainfall · seasonal signals</div>
              </div>
              <div className={styles.layerArrow}>↓</div>
              <div className={styles.architectureLayer} id="refinement">
                <div className={styles.layerHeader}>Peak-sensitive model</div>
                <div className={styles.layerItems}>Conv1D · BiLSTM · temporal attention · magnitude-weighted training</div>
              </div>
              <div className={styles.layerArrow}>↓</div>
              <div className={styles.architectureLayer}>
                <div className={styles.layerHeader}>Reproducible evaluation</div>
                <div className={styles.layerItems}>Training-only scaling · tests for past-only streamflow features · persistence baseline</div>
              </div>
            </div>
            <p className="reveal">
              The model uses same-day observed weather and streamflow observed before the prediction day. It is not a multi-day forecast.
            </p>
            <div className={`${styles.chronoSplit} reveal`} id="validation">
              <div className={styles.chronoHeader}><span>EARLIER</span><span>LATER</span></div>
              <div className={styles.chronoBar}>
                <div className={styles.chronoTrain}>Training period · 70%</div>
                <div className={styles.chronoVal}>Validation period · 30%</div>
              </div>
              <div className={styles.chronoCaption}>107 chronological validation observations; training-only scaling. The validation period was also used for checkpoint selection.</div>
            </div>

            <h2 id="results" className="reveal">
              <a href="#results" className={styles.headingAnchor}>link</a>Results
            </h2>
            <p className="reveal">
              Performance comparison across the 107-observation validation period:
            </p>
            <div className={`${styles.editorialTableWrapper} reveal`}>
              <table className={styles.editorialTable}>
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className={styles.numCol}>DeepFlood</th>
                    <th className={styles.numCol}>Persistence baseline</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>MAE</strong></td>
                    <td className={styles.numCol}>130.8 m³/s</td>
                    <td className={styles.numCol}>126.9 m³/s</td>
                  </tr>
                  <tr>
                    <td><strong>RMSE</strong></td>
                    <td className={styles.numCol}>148.1 m³/s</td>
                    <td className={styles.numCol}>312.8 m³/s</td>
                  </tr>
                  <tr>
                    <td><strong>NSE</strong></td>
                    <td className={styles.numCol}>0.726</td>
                    <td className={styles.numCol}>−0.222</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="reveal">
              DeepFlood reduces RMSE by approximately 52.6% relative to persistence. DeepFlood MAE is approximately 3.0% higher than persistence.
            </p>

            <p className="reveal">
              Diagnostic on the largest event in the validation period:
            </p>
            <div className={`${styles.editorialTableWrapper} reveal`}>
              <table className={styles.editorialTable}>
                <thead>
                  <tr>
                    <th>Validation peak diagnostic</th>
                    <th className={styles.numCol}>Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Observed peak</strong></td>
                    <td className={styles.numCol}>2,576.39 m³/s</td>
                  </tr>
                  <tr>
                    <td><strong>Predicted peak</strong></td>
                    <td className={styles.numCol}>2,800.68 m³/s</td>
                  </tr>
                  <tr>
                    <td><strong>Magnitude error</strong></td>
                    <td className={styles.numCol}>+8.7%</td>
                  </tr>
                  <tr>
                    <td><strong>Timing lag</strong></td>
                    <td className={styles.numCol}>0 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className={`reveal ${styles.metricsNote}`}>
              This diagnostic covers a single event and is not evidence of reliable peak performance across extreme events.
            </p>

            <span id="limitations" />
            <h2 id="interpretation" className="reveal">
              <a href="#interpretation" className={styles.headingAnchor}>link</a>Interpretation &amp; limitations
            </h2>
            <p className="reveal">
              The model better captures large errors in this validation period, but persistence retains a slight MAE advantage. The validation period was also used for checkpoint selection; the single-basin, small-sample experiment does not establish independent-test or cross-basin performance, nor isolate the benefit of weighting.
            </p>

            <h2 id="artifact" className="reveal">
              <a href="#artifact" className={styles.headingAnchor}>link</a>Evaluation dashboard
            </h2>
            <p className="reveal">
              The published dashboard presents precomputed predictions and baseline comparisons, not live inference or an operational flood-warning system.
            </p>
            <figure className="reveal">
              <a href={DEEPFLOOD_PROJECT.liveUrl} target="_blank" rel="noreferrer">
                <Image src="/projects/deepflood/covers/streamflow-evaluation.webp" width={1023} height={682} alt="DeepFlood streamflow evaluation dashboard" style={{ width: "100%", height: "auto" }} />
              </a>
            </figure>
            <p className="reveal">
              <a href="https://github.com/lighthouse16/deepflood/blob/main/scripts/evaluate_model.py" target="_blank" rel="noreferrer" className={styles.metaLink} style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <GitHubIcon size={13} /> Evaluation script
              </a>
              {" · "}
              <a href="https://github.com/lighthouse16/deepflood/blob/main/scripts/test_pipeline.py" target="_blank" rel="noreferrer" className={styles.metaLink} style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <GitHubIcon size={13} /> Temporal pipeline tests
              </a>
            </p>
          </article>
        </div>

        {/* Sticky Table of Contents Sidebar */}
        <aside className={styles.sidebar} aria-label="Table of contents">
          <div className={styles.tocHeader}>
            On This Page
          </div>
          <LineSidebar
            items={sections.map(({ label }) => label)}
            accentColor="var(--ink)"
            textColor="var(--muted)"
            markerColor="var(--line)"
            showIndex={false}
            itemGap={12}
            fontSize={0.85}
            onItemClick={(index) => {
              const el = document.getElementById(sections[index].id);
              if (el) {
                el.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
              }
            }}
          />
        </aside>

      </div>
    </div>
  );
}
