"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Plus, ChevronDown } from "lucide-react";
import styles from "./Experience.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PrimaryExperience {
  id: string;
  period: string;
  location?: string;
  color: "green" | "blue" | "yellow";
  org: string;
  role: string;
  supportingStrong?: string;
  supportingText: string;
  details: string[];
}

interface AdditionalExperience {
  id: string;
  org: string;
  role: string;
  period: string;
  detail: string;
}

const primaryEntries: PrimaryExperience[] = [
  {
    id: "seas",
    period: "Jul – Aug 2025",
    location: "Quảng Bình, Vietnam",
    color: "green",
    org: "Summer in Engineering and Applied Sciences (SEAS)",
    role: "Participant · AI/ML Summer Program",
    supportingStrong: "43 of 400+",
    supportingText: "applicants selected",
    details: [
      "Completed an intensive machine learning program adapted from MIT coursework, contributing to a collaborative flood-modeling prototype through exploratory data analysis, feature engineering, and temporal modeling.",
      "Presented the project to an international panel and subsequently continued its development independently as DeepFlood.",
    ],
  },
  {
    id: "wealthskey",
    period: "May – Aug 2026",
    location: "Hong Kong SAR",
    color: "blue",
    org: "Wealthskey Limited",
    role: "Software Engineering Intern",
    supportingText: "Full-stack development & applied AI",
    details: [
      "Contributed full-stack engineering across commercial web platforms, including AI-mmi (PHP/Laravel, MySQL) and Candyydate (React, TypeScript, PostgreSQL), spanning internship work and follow-on releases into late 2026.",
      "Built Stripe checkout, webhook verification, server-side pricing and GST workflows, atomic PostgreSQL booking locks, and durable callback notification delivery.",
      "Prototyped multilingual voice recognition and reply-language routing (Cantonese and Mandarin disambiguation), streaming/TTS integration, and spend-guarded provider fallbacks in staging.",
      "Supported hosting migration database checks, immutable release packaging, rollback safeguards, and isolated regression suites.",
    ],
  },
  {
    id: "micro-fund",
    period: "Nov 2026",
    location: "Hong Kong",
    color: "yellow",
    org: "PolyU Micro Fund",
    role: "STEM Pitch Platform · Project team",
    supportingText: "AI-assisted STEM education",
    details: [
      "Collaborated on the STEM Pitch Platform team, proposing an AI-assisted STEM education concept built around interactive video-based pitch evaluation and AI chatbot guidance.",
      "Selected as a Category A Semi-Final Winner in the PolyU Micro Fund 2026/27 (Cohort 1), advancing through pitch-deck evaluation.",
    ],
  },
];

const additionalEntries: AdditionalExperience[] = [
  {
    id: "symposium",
    org: "PolyU Symposium on Innovations for a Sustainable Future",
    role: "Research Proposal Presenter",
    period: "Nov 2025",
    detail:
      "Hong Kong · Proposed an EdTech framework combining adaptive spaced repetition and quantitative learning analytics for STEM retention, defending methodology and feasibility before a faculty research panel.",
  },
  {
    id: "funix",
    org: "FUNiX",
    role: "Part-time Academic Mentor",
    period: "Nov 2023 – Oct 2025",
    detail:
      "Remote · Mentored learners in mathematics and programming fundamentals, reviewed assignments for logic errors, and provided structured feedback on algorithms and data structures.",
  },
  {
    id: "tekmonk",
    org: "TekMonk Technology Academy",
    role: "Project Collaborator & Mentor",
    period: "Jun 2025",
    detail:
      "Vietnam · Facilitated hands-on sessions in programming, AI, product design, and presentation, guiding students from ideation through technical implementation.",
  },
];

const colorMap: Record<PrimaryExperience["color"], string> = {
  green: "var(--green)",
  blue: "var(--blue)",
  yellow: "var(--yellow)",
};

export const Experience = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showMore, setShowMore] = useState(false);
  const [expandedExtraIds, setExpandedExtraIds] = useState<Record<string, boolean>>({});

  const scheduleScrollRefresh = useCallback(() => {
    if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
    refreshTimerRef.current = setTimeout(
      () => ScrollTrigger.refresh(),
      reduceMotion ? 20 : 360
    );
  }, [reduceMotion]);

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
    };
  }, []);

  const togglePrimary = useCallback(
    (id: string) => {
      setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
      scheduleScrollRefresh();
    },
    [scheduleScrollRefresh]
  );

  const toggleMore = useCallback(() => {
    setShowMore((prev) => {
      if (prev) setExpandedExtraIds({});
      return !prev;
    });
    scheduleScrollRefresh();
  }, [scheduleScrollRefresh]);

  const toggleExtra = useCallback(
    (id: string) => {
      setExpandedExtraIds((prev) => ({ ...prev, [id]: !prev[id] }));
      scheduleScrollRefresh();
    },
    [scheduleScrollRefresh]
  );

  const handleTransitionEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.propertyName === "grid-template-rows") {
        ScrollTrigger.refresh();
      }
    },
    []
  );

  useGSAP(
    () => {
      if (reduceMotion) return;

      if (spineRef.current && timelineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 68%",
              end: "bottom 78%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-exp-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-exp-dot]").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: dot,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={styles.section}
      aria-labelledby="exp-title"
    >
      <div className={`container ${styles.header}`}>
        <p className="eyebrow">03 / Experience</p>
        <h2 id="exp-title" className={styles.title}>
          Along <span>the way.</span>
        </h2>
      </div>

      <div className="container">
        <div ref={timelineRef} className={styles.timeline}>
          <div className={styles.spineTrack} aria-hidden="true" />
          <div ref={spineRef} className={styles.spine} aria-hidden="true" />

          <div className={styles.rows}>
            {primaryEntries.map((entry, index) => {
              const isOpen = Boolean(expandedIds[entry.id]);
              const side = index % 2 === 0 ? "left" : "right";
              const panelId = `exp-panel-${entry.id}`;

              return (
                <div
                  key={entry.id}
                  className={`${styles.row} ${styles[side]}`}
                  data-exp-row
                >
                  <div
                    className={styles.dot}
                    style={
                      { "--dot-color": colorMap[entry.color] } as React.CSSProperties
                    }
                    data-exp-dot
                    aria-hidden="true"
                  />

                  <div className={styles.metaSlot}>
                    <span className={styles.period}>{entry.period}</span>
                    {entry.location && (
                      <span className={styles.location}>{entry.location}</span>
                    )}
                  </div>

                  <div className={styles.cardSlot}>
                    <button
                      type="button"
                      className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`}
                      onClick={() => togglePrimary(entry.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <div className={styles.cardTop}>
                        {entry.id === "seas" ? (
                          <Image
                            src="/seas-logo.png"
                            alt=""
                            width={64}
                            height={64}
                            className={`${styles.cardLogo} ${styles.cardLogoSeas}`}
                            aria-hidden="true"
                          />
                        ) : entry.id === "wealthskey" ? (
                          <Image
                            src="/wealthskey-logo.svg"
                            alt=""
                            width={44}
                            height={44}
                            className={styles.cardLogo}
                            aria-hidden="true"
                          />
                        ) : (
                          <Image
                            src="/micro-fund-logo.svg"
                            alt=""
                            width={84}
                            height={22}
                            className={`${styles.cardLogo} ${styles.cardLogoMicroFund}`}
                            aria-hidden="true"
                          />
                        )}
                        <div className={styles.cardHeading}>
                          <h3 className={styles.org}>{entry.org}</h3>
                          <p className={styles.role}>{entry.role}</p>
                        </div>
                      </div>

                      <div
                        id={panelId}
                        className={`${styles.expandable} ${
                          isOpen ? styles.expanded : ""
                        }`}
                        onTransitionEnd={handleTransitionEnd}
                      >
                        <div className={styles.expandableInner}>
                          <div className={styles.detailsBody}>
                            {entry.details.map((text) => (
                              <p key={text}>{text}</p>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className={styles.cardFooter}>
                        <p className={styles.supporting}>
                          {entry.supportingStrong && (
                            <>
                              <strong>{entry.supportingStrong}</strong>{" "}
                            </>
                          )}
                          {entry.supportingText}
                        </p>
                        <span className={styles.toggleCircle} aria-hidden="true">
                          <Plus
                            size={16}
                            strokeWidth={1.85}
                            className={styles.toggleIcon}
                          />
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.moreControl}>
            <button
              type="button"
              className={styles.moreButton}
              onClick={toggleMore}
              aria-expanded={showMore}
              aria-controls="additional-experience-list"
            >
              <span>
                {showMore
                  ? "Show less"
                  : `More experience (${additionalEntries.length})`}
              </span>
              <ChevronDown
                size={15}
                strokeWidth={1.85}
                className={`${styles.moreChevron} ${
                  showMore ? styles.moreChevronOpen : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div
          id="additional-experience-list"
          className={`${styles.additionalCollapse} ${
            showMore ? styles.additionalExpanded : ""
          }`}
          aria-hidden={!showMore}
          onTransitionEnd={handleTransitionEnd}
        >
          <div className={styles.additionalInner}>
            <div className={styles.additionalList}>
              {additionalEntries.map((item) => {
                const isDetailOpen = Boolean(expandedExtraIds[item.id]);
                const detailId = `exp-extra-${item.id}`;

                return (
                  <div key={item.id} className={styles.additionalRow}>
                    <button
                      type="button"
                      className={styles.additionalButton}
                      onClick={() => toggleExtra(item.id)}
                      aria-expanded={isDetailOpen}
                      aria-controls={detailId}
                      tabIndex={showMore ? 0 : -1}
                    >
                      <div className={styles.additionalMain}>
                        <h3 className={styles.additionalOrg}>{item.org}</h3>
                        <p className={styles.additionalRole}>{item.role}</p>
                      </div>
                      <div className={styles.additionalMeta}>
                        <span className={styles.additionalPeriod}>
                          {item.period}
                        </span>
                        <ChevronDown
                          size={14}
                          strokeWidth={1.75}
                          className={`${styles.additionalChevron} ${
                            isDetailOpen ? styles.additionalChevronOpen : ""
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    <div
                      id={detailId}
                      className={`${styles.additionalDetailWrap} ${
                        isDetailOpen ? styles.additionalDetailOpen : ""
                      }`}
                      onTransitionEnd={handleTransitionEnd}
                    >
                      <div className={styles.additionalDetailInner}>
                        <p className={styles.additionalDetail}>{item.detail}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
