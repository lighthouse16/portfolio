"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Plus, Minus, ChevronDown } from "lucide-react";
import styles from "./Experience.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PrimaryExperience {
  id: string;
  period: string;
  location?: string;
  color: "green" | "blue" | "yellow";
  org: string;
  orgQualifier?: string;
  website?: string;
  role: string;
  supportingText: string;
  metrics?: { value: string; label: string; detail: string; href?: string }[];
  details: string[];
  summary: string;
  projects?: { name: string; href: string }[];
}

interface AdditionalExperience {
  id: string;
  org: string;
  website?: string;
  role: string;
  period: string;
  location: string;
  detail: string;
}

const primaryEntries: PrimaryExperience[] = [
  {
    summary: "Selected for an intensive machine learning programme guided by researchers and engineers affiliated with institutions including MIT, Harvard, CERN, NVIDIA and Ericsson Research.",
    projects: [{ name: "DeepFlood", href: "/projects/deepflood/" }],
    id: "seas",
    period: "Jul – Aug 2025",
    location: "Quảng Bình, Vietnam",
    color: "green",
    org: "Summer in Engineering and Applied Sciences (SEAS)",
    website: "https://seas-cvn.com/about",
    role: "Selected Participant · Applied Machine Learning",
    supportingText: "",
    details: [
      "Co-developed a flood modelling prototype for Central Vietnam and presented the findings to an international panel. I later continued the work independently, refining feature engineering, chronological validation and model comparisons to improve the quality of the research.",
    ],
    metrics: [
      { value: "43 of 400+", label: "Applicants selected", detail: "Nationwide selection" },
      { value: "52.6%", label: "Lower validation RMSE vs. persistence", detail: "Independent research extension" },
    ],
  },
  {
    summary: "Migrated a live platform across hosting environments, modernised backend infrastructure, and contributed to applied AI and commercial application engineering.",
    projects: [{ name: "AI-mmi", href: "/projects/ai-mmi/" }, { name: "Candyydate", href: "/projects/candyydate/" }],
    id: "wealthskey",
    period: "May – Aug 2026",
    location: "Hong Kong SAR",
    color: "blue",
    org: "Wealthskey Limited",
    website: "https://www.wealthskey.io/",
    role: "Software Engineering Intern",
    supportingText: "",
    metrics: [
      { value: "+14.3 pp", label: "Language identification accuracy", detail: "42-sample multilingual model benchmark" },
      { value: "74 of 74", label: "Business tables reconciled", detail: "Matching source and destination row counts" },
    ],
    details: [
      "Carried out a live hosting migration from Cloudways to Bluehost, resolving database compatibility issues and verifying data integrity through cutover. Worked on a Laravel framework upgrade, deployment automation and staging validation, alongside multilingual speech evaluation and Candyydate’s booking and access-control workflows.",
    ],
  },
  {
    summary: "Leading technical development of a bilingual education platform that helps students develop STEM ideas and practise presenting them.",
    id: "stem-pitch",
    period: "Oct 2026 – Present",
    location: "Hong Kong SAR",
    color: "yellow",
    org: "STEM Pitch",
    orgQualifier: "Early-stage Startup",
    role: "Technical Lead",
    supportingText: "",
    details: [
      "Translating educational requirements into an MVP architecture and AI-assisted learning workflows. Defining how project context carries from problem discovery to pitch practice, how feedback is generated against evidence, and how teachers review it before release.",
    ],
    metrics: [
      {
        value: "HK$20,000",
        label: "Startup funding awarded",
        detail: "PolyU Micro Fund 2026/27",
        href: "https://www.polyu.edu.hk/kteo/entrepreneurship/funding_investment/polyu-micro-fund-scheme/",
      },
      { value: "MVP", label: "In development", detail: "AI-assisted student practice and teacher review" },
    ],
  },
];

const additionalEntries: AdditionalExperience[] = [
  {
    id: "symposium",
    org: "PolyU Symposium on Innovations for a Sustainable Future",
    website: "https://www.polyu.edu.hk/sao/student-resources-and-support-section/residential-life/residential-education/event-highlights/polyu-hall-festival/symposium/",
    role: "Research Proposal Presenter",
    period: "Nov 2025",
    location: "Hong Kong",
    detail:
      "Presented a proposal for adaptive spaced repetition and learning analytics to improve STEM knowledge retention, explaining the methodology, evaluation criteria and feasibility to a faculty research panel.",
  },
  {
    id: "funix",
    org: "FUNiX",
    website: "https://funix.edu.vn/",
    role: "Part-time Academic Mentor",
    period: "Nov 2023 – Oct 2025",
    location: "Remote",
    detail:
      "Mentored learners in mathematics and programming fundamentals, reviewed assignments for logic errors, and provided structured feedback on algorithms and data structures.",
  },
  {
    id: "tekmonk",
    org: "TekMonk Technology Academy",
    website: "https://tekmonk.edu.vn/",
    role: "Project Collaborator & Mentor",
    period: "Jun 2025",
    location: "Vietnam",
    detail:
      "Guided students through programming, AI and presentation activities, helping them translate ideas into working technical projects and explain their decisions.",
  },
];

const colorMap: Record<PrimaryExperience["color"], string> = {
  green: "var(--green)",
  blue: "var(--blue)",
  yellow: "var(--yellow)",
};

function OrganizationWebsite({ org, website }: { org: string; website: string }) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={styles.orgWebsite} href={website} aria-label={`Official website for ${org}`}>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

export const Experience = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const restoreToggleFocus = useRef<string | null>(null);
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
            {primaryEntries.map((entry) => {
              const isOpen = Boolean(expandedIds[entry.id]);
              const ToggleIcon = isOpen ? Minus : Plus;
              const panelId = `exp-panel-${entry.id}`;
              const toggleCard = () => {
                setExpandedIds((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }));
                scheduleScrollRefresh();
              };
              const toggleInProjects = Boolean(isOpen && entry.metrics && entry.projects);
              const toggle = (
                <button
                  ref={(button) => {
                    if (button && restoreToggleFocus.current === entry.id) {
                      restoreToggleFocus.current = null;
                      button.focus({ preventScroll: true });
                    }
                  }}
                  type="button"
                  className={styles.toggleCircle}
                  onClick={(event) => {
                    if (entry.metrics && entry.projects && document.activeElement === event.currentTarget) {
                      restoreToggleFocus.current = entry.id;
                    }
                    toggleCard();
                  }}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${entry.org}`}
                >
                  <ToggleIcon size={16} aria-hidden="true" />
                </button>
              );

              return (
                <div
                  key={entry.id}
                  className={styles.row}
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
                    <div
                      className={`${styles.card} ${entry.metrics ? styles.metricsCard : ""} ${isOpen ? styles.cardOpen : ""}`}
                      onClick={(event) => {
                        if (event.target instanceof Element && event.target.closest("a, button")) return;
                        if (window.getSelection()?.type === "Range") return;
                        toggleCard();
                      }}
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
                        ) : entry.id === "stem-pitch" ? (
                          <Image
                            src="/stem-pitch-logo.png"
                            alt=""
                            width={52}
                            height={52}
                            className={styles.cardLogo}
                            aria-hidden="true"
                          />
                        ) : null}
                        <div className={styles.cardHeading}>
                          <h3 className={styles.org}>
                            {entry.org}
                            {entry.orgQualifier && (
                              <span className={styles.orgQualifier}> · {entry.orgQualifier}</span>
                            )}
                            {entry.website && <OrganizationWebsite org={entry.org} website={entry.website} />}
                          </h3>
                          <p className={styles.role}>{entry.role}</p>
                        </div>
                      </div>

                      <p className={styles.summary}>{entry.summary}</p>

                      <div className={`${styles.cardFooter} ${isOpen && entry.metrics && !entry.projects ? styles.footerAfterDetails : ""}`}>
                        {entry.supportingText && (
                          <p className={styles.supporting}>{entry.supportingText}</p>
                        )}
                        {!toggleInProjects && toggle}
                      </div>

                      <div
                        id={panelId}
                        inert={!isOpen}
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
                          {entry.metrics && (
                            <div className={styles.metrics}>
                              {entry.metrics.map(({ value, label, detail, href }) => (
                                <div key={label}>
                                  <p className={styles.metricValue}>{value}</p>
                                  <p className={styles.metricHeading}>{label}</p>
                                  <p className={styles.metricDetail}>
                                    {href ? (
                                      <a className={styles.metricLink} href={href} target="_blank" rel="noopener noreferrer">
                                        {detail}
                                        <ArrowUpRight size={14} aria-hidden="true" />
                                      </a>
                                    ) : detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                          {entry.projects && (
                            <div className={`${styles.projects} ${entry.id === "wealthskey" ? styles.wealthskeyProjects : styles.seasProjects}`}>
                              <div className={styles.projectContent}>
                                <span>Associated projects:</span>
                                <div className={styles.projectLinks}>
                                  {entry.projects.map((project) => (
                                    <Link key={project.href} href={project.href}>
                                      {project.name}
                                      <ArrowUpRight size={16} aria-hidden="true" />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                              {toggleInProjects && toggle}
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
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
                    <div
                      className={styles.additionalButton}
                      onClick={(event) => {
                        if (event.target instanceof Element && event.target.closest("a")) return;
                        if (window.getSelection()?.type === "Range") return;
                        toggleExtra(item.id);
                      }}
                    >
                      <div className={styles.additionalLead}>
                        <span
                          className={styles.additionalBrand}
                          aria-hidden="true"
                        >
                          {item.id === "symposium" && (
                            <svg
                              viewBox="0 0 195 195"
                              className={styles.additionalLogoPolyU}
                            >
                              <path
                                fill="#8F1329"
                                d="m24.6 60.3c7.5-1.5 15.3-0.9 22.5 2l40.3-40.3c5.6-5.6 14.9-5.4 20.5 0.2 5.6 5.6 5.6 15 0 20.6l-10.3 10.4-15.6-15.5-12.2 12.2 43.4 43.5 12.3-12.3-15.5-15.5 10.2-10.2 0.1-0.1c12.5-12.5 12.5-32.8 0-45.2-12.5-12.5-32.8-12.6-45.3-0.1 0 0-50.4 50.4-50.4 50.3zm110.4-35.5c1.6 7.4 0.9 15.3-2 22.4l40.3 40.3c5.6 5.6 5.5 14.9-0.1 20.5-5.7 5.7-15 5.7-20.6 0l-10.4-10.3 15.5-15.5-12.3-12.3-43.4 43.5 12.3 12.2 15.5-15.4 10.2 10.2v0.1c12.5 12.4 32.8 12.4 45.3 0 12.5-12.6 12.6-32.9 0.1-45.4 0 0-50.4-50.4-50.4-50.3zm35.7 110.3c-7.5 1.6-15.3 0.9-22.5-2l-40.3 40.3c-5.6 5.6-14.9 5.4-20.5-0.2-5.6-5.6-5.6-15 0-20.6l10.3-10.3 15.5 15.5 12.3-12.3-43.4-43.4-12.3 12.2 15.5 15.5-10.3 10.3c-12.5 12.5-12.5 32.8 0 45.3 12.5 12.5 32.8 12.6 45.3 0.1 0 0 50.4-50.4 50.4-50.4zm-110.4 35.6c-1.6-7.5-0.9-15.3 2-22.5l-40.3-40.3c-5.6-5.6-5.4-14.9 0.2-20.5 5.6-5.6 15-5.6 20.6 0l10.3 10.4-15.5 15.5 12.3 12.3 43.4-43.5-12.2-12.3-15.5 15.5-10.3-10.2v-0.1c-12.5-12.5-32.8-12.5-45.3 0-12.5 12.5-12.6 32.8-0.1 45.3 0 0 50.4 50.4 50.4 50.4z"
                              />
                            </svg>
                          )}
                          {item.id === "funix" && (
                            <Image
                              src="/funix-logo.png"
                              alt=""
                              width={400}
                              height={164}
                              className={styles.additionalLogoFunix}
                            />
                          )}
                          {item.id === "tekmonk" && (
                            <Image
                              src="/tekmonk-logo.png"
                              alt=""
                              width={322}
                              height={400}
                              className={styles.additionalLogoTekmonk}
                            />
                          )}
                        </span>
                        <div className={styles.additionalMain}>
                          <h3 className={styles.additionalOrg}>
                            {item.org}
                            {item.website && <OrganizationWebsite org={item.org} website={item.website} />}
                          </h3>
                          <p className={styles.additionalRole}>{item.role} · {item.location}</p>
                        </div>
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
                      <button
                        type="button"
                        className={styles.additionalToggle}
                        aria-expanded={isDetailOpen}
                        aria-controls={detailId}
                        aria-label={`${isDetailOpen ? "Collapse" : "Expand"} ${item.org}`}
                        tabIndex={showMore ? 0 : -1}
                      />
                    </div>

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
