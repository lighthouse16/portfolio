"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TextType from "./TextType";
import { SplitReveal } from "./SplitReveal";
import styles from "./About.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from("[data-reveal]", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.about}
      aria-labelledby="about-title"
    >
      <div className={`container ${styles.grid}`}>
        <p className="eyebrow" data-reveal>
          01 / About
        </p>
        <div className={styles.copy}>
          <h2 id="about-title" className={styles.statement} data-reveal>
            <span className="sr-only">Turning data into dependable systems.</span>
            {/* Invisible spacer to reserve height and prevent layout shift */}
            <span aria-hidden="true" className={styles.spacer}>
              {"Turning data into dependable\nsystems."}
            </span>
            
            <div className={styles.typingWrapper} aria-hidden="true">
              <TextType
                text={[
                  "Between models\nand systems.",
                  "Turning data into dependable\nsystems.",
                  "From experimentation\nto deployment."
                ]}
                typingSpeed={28}
                deletingSpeed={16}
                pauseDuration={2500}
                showCursor={true}
                cursorCharacter="|"
                textColors={["var(--ink)", "var(--ink)", "var(--ink)"]}
              />
            </div>
          </h2>
          <div className={styles.bio}>
            <SplitReveal text="I'm a Computer Science student at The Hong Kong Polytechnic University, pursuing a minor in Applied Mathematics." />
            <SplitReveal
              delay={0.04}
              text="I build software for AI and data-intensive systems, focusing on backend engineering, data pipelines and model evaluation. I turn unstructured data and model outputs into usable applications, with attention to correctness, evaluation and reliable delivery."
            />
            <SplitReveal
              delay={0.08}
              text="I'm especially interested in financial technology and the engineering behind quantitative research and decision-making."
            />
          </div>

          <div className={styles.education} data-reveal>
            <div className={styles.eduBrand}>
              <svg
                className={styles.eduLogo}
                viewBox="0 0 195 195"
                aria-hidden="true"
              >
                <path
                  fill="#8F1329"
                  d="m24.6 60.3c7.5-1.5 15.3-0.9 22.5 2l40.3-40.3c5.6-5.6 14.9-5.4 20.5 0.2 5.6 5.6 5.6 15 0 20.6l-10.3 10.4-15.6-15.5-12.2 12.2 43.4 43.5 12.3-12.3-15.5-15.5 10.2-10.2 0.1-0.1c12.5-12.5 12.5-32.8 0-45.2-12.5-12.5-32.8-12.6-45.3-0.1 0 0-50.4 50.4-50.4 50.3zm110.4-35.5c1.6 7.4 0.9 15.3-2 22.4l40.3 40.3c5.6 5.6 5.5 14.9-0.1 20.5-5.7 5.7-15 5.7-20.6 0l-10.4-10.3 15.5-15.5-12.3-12.3-43.4 43.5 12.3 12.2 15.5-15.4 10.2 10.2v0.1c12.5 12.4 32.8 12.4 45.3 0 12.5-12.6 12.6-32.9 0.1-45.4 0 0-50.4-50.4-50.4-50.3zm35.7 110.3c-7.5 1.6-15.3 0.9-22.5-2l-40.3 40.3c-5.6 5.6-14.9 5.4-20.5-0.2-5.6-5.6-5.6-15 0-20.6l10.3-10.3 15.5 15.5 12.3-12.3-43.4-43.4-12.3 12.2 15.5 15.5-10.3 10.3c-12.5 12.5-12.5 32.8 0 45.3 12.5 12.5 32.8 12.6 45.3 0.1 0 0 50.4-50.4 50.4-50.4zm-110.4 35.6c-1.6-7.5-0.9-15.3 2-22.5l-40.3-40.3c-5.6-5.6-5.4-14.9 0.2-20.5 5.6-5.6 15-5.6 20.6 0l10.3 10.4-15.5 15.5 12.3 12.3 43.4-43.5-12.2-12.3-15.5 15.5-10.3-10.2v-0.1c-12.5-12.5-32.8-12.5-45.3 0-12.5 12.5-12.6 32.8-0.1 45.3 0 0 50.4 50.4 50.4 50.4z"
                />
              </svg>
              <div className={styles.eduMain}>
                <h3 className={styles.eduOrg}>
                  The Hong Kong Polytechnic University
                </h3>
                <p className={styles.eduDetail}>BSc (Hons) Computer Science</p>
                <p className={styles.eduDetail}>Minor in Applied Mathematics</p>
              </div>
            </div>
            <div className={styles.eduMeta}>
              <span className={styles.eduPeriod}>2025 – 2029</span>
              <span className={styles.eduLocation}>Hong Kong</span>
            </div>
          </div>
        </div>
      </div>


    </section>
  );
};
