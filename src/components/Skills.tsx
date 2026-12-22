"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, Database, MessageCircle, Search, type LucideIcon } from "lucide-react";
import styles from "./Skills.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SkillGroup = {
  id: string;
  label: string;
  items: { name: string; note: string; devicon?: string; simpleicon?: string; src?: string; Lucide?: LucideIcon }[];
};

const groups: SkillGroup[] = [
  {
    id: "programming", label: "Programming",
    items: [
      { name: "Python", note: "Applied ML, backend & data pipelines", devicon: "python" },
      { name: "SQL", note: "Relational data modelling & querying", Lucide: Database },
      { name: "C++", note: "Algorithms & data structures", devicon: "cplusplus" },
      { name: "TypeScript", note: "Full-stack application & API integration", devicon: "typescript" },
      { name: "PHP", note: "Backend application engineering", devicon: "php" },
      { name: "Java", note: "Object-oriented programming", devicon: "java" },
      { name: "C", note: "Programming fundamentals", src: "/c-logo.svg" },
    ],
  },
  {
    id: "ml-data", label: "ML & Data",
    items: [
      { name: "LLM Integration", note: "Structured extraction, grounding & streaming", Lucide: MessageCircle },
      { name: "Information Retrieval", note: "Hybrid retrieval & explicit filters", Lucide: Search },
      { name: "TensorFlow / Keras", note: "Neural networks & time-series models", devicon: "tensorflow" },
      { name: "Scikit-learn", note: "Preprocessing & experimental evaluation", devicon: "scikitlearn" },
      { name: "Pandas / NumPy", note: "Data processing & numerical computing", devicon: "pandas" },
      { name: "Time-Series Modelling", note: "Leakage-aware validation & baseline comparison", Lucide: Activity },
    ],
  },
  {
    id: "systems", label: "Systems",
    items: [
      { name: "PostgreSQL", note: "Relational modelling, transactions & task queues", devicon: "postgresql" },
      { name: "FastAPI", note: "Backend services & REST API integration", devicon: "fastapi" },
      { name: "pgvector", note: "Embedding search & semantic deduplication", Lucide: Search },
      { name: "Laravel", note: "Backend services & application modernisation", devicon: "laravel" },
      { name: "MySQL / MariaDB", note: "Database compatibility & migration", devicon: "mysql" },
      { name: "Docker / Linux", note: "Reproducible environments & deployment", devicon: "docker" },
      { name: "Git / GitHub Actions", note: "Version control, testing & release automation", devicon: "git" },
    ],
  },
  {
    id: "languages", label: "Languages",
    items: [
      { name: "English", note: "IELTS 7.5", Lucide: MessageCircle },
      { name: "Vietnamese", note: "Native", Lucide: MessageCircle },
      { name: "Chinese", note: "A1", Lucide: MessageCircle },
    ],
  },
];

export const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 861px) and (prefers-reduced-motion: no-preference)", () => {
      const syncTab = ({ progress }: ScrollTrigger) => {
        setActiveIndex(Math.min(Math.floor(progress * groups.length), groups.length - 1));
      };

      triggerRef.current = ScrollTrigger.create({
        id: "skills-tabs",
        trigger: section,
        start: () => `top ${92 + parseFloat(getComputedStyle(section).scrollMarginTop)}px`,
        end: () => `+=${window.innerHeight * 1.2}`,
        pin: true,
        refreshPriority: 1,
        onUpdate: syncTab,
        onRefresh: syncTab,
      });

      return () => { triggerRef.current = null; };
    });

    return () => media.revert();
  }, { scope: sectionRef });

  useEffect(() => {
    if (!triggerRef.current) ScrollTrigger.refresh(true);
  }, [activeIndex]);

  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const tab = tabRefs.current[activeIndex];
    if (!indicator || !tab) return;

    const positionIndicator = () => {
      const tabs = indicator.parentElement;
      if (!tabs) return;
      const tabRect = tab.getBoundingClientRect();
      const tabsRect = tabs.getBoundingClientRect();
      indicator.style.setProperty("--indicator-x", `${tabRect.left - tabsRect.left}px`);
      indicator.style.setProperty("--indicator-y", `${tabRect.bottom - tabsRect.top - 2}px`);
      indicator.style.setProperty("--indicator-w", `${tabRect.width}px`);
      indicator.dataset.ready = "true";
    };

    positionIndicator();
    const observer = new ResizeObserver(positionIndicator);
    if (indicator.parentElement) observer.observe(indicator.parentElement);
    tabRefs.current.forEach((button) => { if (button) observer.observe(button); });
    return () => observer.disconnect();
  }, [activeIndex]);

  function selectTab(index: number) {
    setActiveIndex(index);
    const trigger = triggerRef.current;
    if (!trigger) return;

    const progress = (index + 0.5) / groups.length;
    const top = trigger.start + (trigger.end - trigger.start) * progress;
    window.scrollTo({ top, behavior: "instant" });
    ScrollTrigger.update();
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % groups.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + groups.length) % groups.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else return;

    event.preventDefault();
    tabRefs.current[next]?.focus({ preventScroll: true });
    selectTab(next);
  };

  return (
    <section ref={sectionRef} id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.header}>
          <p className="eyebrow">02 / Skills</p>
          <h2 id="skills-title" className={styles.title}>
            How I <span>build.</span>
          </h2>
        </div>

        <div className={styles.stage}>
          <div className={styles.tabs} role="tablist" aria-label="Skill groups">
            {groups.map((group, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={group.id}
                  ref={(node) => { tabRefs.current[index] = node; }}
                  id={`skills-tab-${group.id}`}
                  className={styles.tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`skills-panel-${group.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => selectTab(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {group.label}
                </button>
              );
            })}
            <span ref={indicatorRef} className={styles.tabIndicator} aria-hidden="true" />
          </div>

          <div className={styles.panels}>
            {groups.map((group, index) => (
              <article
                key={group.id}
                id={`skills-panel-${group.id}`}
                role="tabpanel"
                aria-labelledby={`skills-tab-${group.id}`}
                hidden={index !== activeIndex}
                tabIndex={index === activeIndex ? 0 : -1}
              >
                <ul className={styles.skillList} role="list">
                  {group.items.map((item) => (
                    <li key={item.name} className={styles.skillItem}>
                      <span className={styles.itemLogo} aria-hidden="true">
                        {item.src ? (
                          <img src={item.src} alt="" loading="lazy" />
                        ) : item.devicon ? (
                          <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${item.devicon.includes('/') ? item.devicon : `${item.devicon}/${item.devicon}-original`}.svg`} alt="" loading="lazy" />
                        ) : item.simpleicon ? (
                          <img src={`https://cdn.simpleicons.org/${item.simpleicon}`} alt="" loading="lazy" />
                        ) : item.Lucide ? (
                          <item.Lucide strokeWidth={1.75} />
                        ) : null}
                      </span>
                      <strong>{item.name}</strong>
                      <span className={styles.note}>{item.note}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
