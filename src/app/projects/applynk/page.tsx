"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import styles from "./AppLynk.module.css";

const sections = [
  { label: "Context", id: "context" },
  { label: "Results", id: "results" },
  { label: "Tech stack", id: "tech-stack" },
  { label: "Architecture", id: "architecture" },
  { label: "My contribution", id: "my-contribution" },
  { label: "Lessons & next steps", id: "lessons" },
];

const techBadges = [
  { icon: "N", label: "Next.js", subtitle: "(Frontend)" },
  { icon: "P", label: "Python", subtitle: "(Backend)" },
  { icon: "TS", label: "TypeScript", subtitle: "" },
  { icon: "S", label: "Supabase", subtitle: "" },
  { icon: "PG", label: "PostgreSQL", subtitle: "" },
  { icon: "D", label: "Docker", subtitle: "" },
  { icon: "V", label: "Vercel", subtitle: "" },
];

const archItems = [
  {
    number: "1",
    title: "System design",
    subtitle: "Defined product scope, features and overall architecture.",
  },
  {
    number: "2",
    title: "Full-stack development",
    subtitle: "Built the web app with Next.js and TypeScript.",
  },
  {
    number: "3",
    title: "Data pipeline",
    subtitle: "Automated opportunity collection, cleaning and dedup.",
  },
  {
    number: "4",
    title: "AI integration",
    subtitle: "Added LLM-based summarisation and personalised recommendation.",
  },
  {
    number: "5",
    title: "Deployment",
    subtitle: "Containerised with Docker and deployed on Vercel.",
  },
];

const contributionRows = [
  ["System design", "Defined product scope, features and overall architecture."],
  ["Full-stack development", "Built the web app with Next.js and TypeScript."],
  ["Data pipeline", "Automated opportunity collection, cleaning and dedup."],
  ["AI integration", "Added LLM-based summarisation and personalised recommendation."],
  ["Deployment", "Containerised with Docker and deployed on Vercel."],
];

const lessons = [
  "End-to-end product development and system design.",
  "Practical use of LLMs for real-world information tasks.",
  "Balancing product usability with technical complexity.",
];

const nextSteps = [
  "Expand data sources and improve coverage.",
  "Add user profiles (preferences, saved searches, alerts).",
  "Explore a mobile app (React Native) for broader access.",
];

const productCards = [
  {
    label: "Discover opportunities for your next step.",
    alt: "AppLynk product screenshot showing the discovery interface",
    src: "/projects/applynk/covers/applynk-cover.png",
    width: 627,
    height: 418,
  },
  {
    label: "Structured opportunity records.",
    alt: "AppLynk product screenshot showing opportunity detail",
    src: "/projects/applynk/covers/applynk-cover.png",
    width: 627,
    height: 418,
  },
  {
    label: "AI-assisted summarisation and recommendation.",
    alt: "AppLynk product screenshot showing AI features",
    src: "/projects/applynk/covers/applynk-cover.png",
    width: 627,
    height: 418,
  },
];

export default function AppLynkCaseStudy() {
  return (
    <main className={styles.page}>
      <div className={`container ${styles.gridContainer}`}>
        <div className={styles.mainContent}>
          <Link href="/#projects" className={styles.backLink}>
            <ArrowLeft size={16} /> Back
          </Link>

          <header className={styles.hero}>
            <p className={styles.eyebrow}>Projects / AppLynk</p>
            <h1 className={styles.title}>AppLynk</h1>
            <p className={styles.subtitle}>
              A platform for discovering and managing academic, career and
              exchange opportunities.
            </p>
            <div className={styles.metaRow}>
              <span>Full-Stack · Data Engineering · LLM Integration</span>
              <span className={styles.metaDot}>·</span>
              <span>Independent project · 2026 · Vietnam</span>
            </div>
            <div className={styles.actions}>
              <a
                href="https://applynk.io.vn/en"
                target="_blank"
                rel="noreferrer"
                className={styles.primaryBtn}
              >
                ↗ Live Demo
              </a>
              <a
                href="https://github.com/lighthouse16/applynk"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryBtn}
              >
                Source Code
              </a>
            </div>
          </header>

          <div className={styles.metrics}>
            <div className={styles.metricCard}>
              <div className={styles.metricValue}>1,200+</div>
              <div className={styles.metricLabel}>Registered users</div>
            </div>
            <div className={styles.metricCard}>
              <div className={styles.metricValue}>15+</div>
              <div className={styles.metricLabel}>Opportunity sources</div>
            </div>
            <div className={styles.metricCard}>
              <div className={styles.metricValue}>3</div>
              <div className={styles.metricLabel}>Core features</div>
            </div>
          </div>

          <div className={styles.sectionHeader}>
            <div className={styles.sectionIcon}>P</div>
            <div>
              <h2 className={styles.sectionTitle}>Product</h2>
              <p className={styles.sectionSubtitle}>
                Key features that help students discover, track and act on
                opportunities.
              </p>
            </div>
          </div>

          <div className={styles.productGrid}>
            {productCards.map((card, index) => (
              <div key={index} className={styles.productCard}>
                <img
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  className={styles.productImage}
                  loading="eager"
                />
              </div>
            ))}
          </div>

          <div className={styles.sectionHeader}>
            <div className={styles.sectionIcon}>C</div>
            <div>
              <h2 className={styles.sectionTitle}>Context &amp; solution</h2>
              <p className={styles.sectionSubtitle}>
                A personal project to address the fragmented and time-consuming
                process of finding academic and career opportunities.
              </p>
            </div>
          </div>

          <div className={styles.contextSolution}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>⚠</div>
              <h3 className={styles.cardTitle}>The problem</h3>
              <p className={styles.cardText}>
                Students have to check multiple websites and manual sources to
                find relevant opportunities, which is inefficient and easy to
                miss.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>✨</div>
              <h3 className={styles.cardTitle}>The solution</h3>
              <p className={styles.cardText}>
                A unified platform that aggregates, organises and
                personalises opportunities with AI-assisted search and
                recommendation.
              </p>
            </div>
          </div>

                          <section className={styles.techStack} id="tech-stack">
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>T</div>
              <div>
                <h2 className={styles.sectionTitle}>Tech stack</h2>
                <p className={styles.sectionSubtitle}>
                  Tools and technologies used to build and deploy AppLynk.
                </p>
              </div>
            </div>
            <div className={styles.badges}>
              {techBadges.map((badge) => (
                <span key={badge.icon} className={styles.badge}>
                  {badge.icon}
                  {badge.label}
                  {badge.subtitle && (
                    <>
                      <span className={styles.metaDot}>·</span>
                      <span className={styles.metaSubtitle}>{badge.subtitle}</span>
                    </>
                  )}
                </span>
              ))}
            </div>
          </section>

                              <section className={styles.architecture} id="architecture">
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>A</div>
              <div>
                <h2 className={styles.sectionTitle}>Architecture</h2>
                <p className={styles.sectionSubtitle}>
                  A high-level view of the system design.
                </p>
              </div>
            </div>
            <div className={styles.archGrid}>
              {archItems.map((item) => (
                <div key={item.number} className={styles.archCard}>
                  <div className={styles.archBadge}>{item.number}</div>
                  <h3 className={styles.archTitle}>{item.title}</h3>
                  <p className={styles.archSubtitle}>{item.subtitle}</p>
                </div>
              ))}
            </div>
            <div className={styles.archFlow}>
              {archItems.map((item, index) => (
                <React.Fragment key={item.number}>
                  <div className={styles.flowIcon}>{item.number}</div>
                  {index < archItems.length - 1 && (
                    <div className={styles.flowLine} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </section>

                              <section className={styles.contribution} id="my-contribution">
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIcon}>M</div>
              <div>
                <h2 className={styles.sectionTitle}>My contribution</h2>
                <p className={styles.sectionSubtitle}>
                  Led the end-to-end development from design to deployment.
                </p>
              </div>
            </div>
            <table className={styles.contributionTable}>
              <thead>
                <tr>
                  <th>Area</th>
                  <th>What I did</th>
                </tr>
              </thead>
              <tbody>
                {contributionRows.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

                              <section className={styles.lessons} id="lessons">
            <div className={styles.lessonCard}>
              <h2 className={styles.lessonTitle}>Key takeaways</h2>
              <ul className={styles.lessonList}>
                {lessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </div>
            <div className={styles.lessonCard}>
              <h2 className={styles.lessonTitle}>Next steps</h2>
              <ul className={styles.lessonList}>
                {nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

                        <aside className={styles.sidebar} aria-label="Table of contents">
          <div className={styles.tocHeader}>Overview</div>
          <nav className={styles.tocNav}>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={styles.tocLink}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </main>
  );
}

import React from "react";

React;
