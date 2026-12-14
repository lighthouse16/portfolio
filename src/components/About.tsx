"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TextType from "./TextType";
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
            {/* Invisible spacer to reserve height and prevent layout shift */}
            <span aria-hidden="true" className={styles.spacer}>
              {"I explore where intelligence\nmeets engineering."}
            </span>
            
            <div className={styles.typingWrapper}>
              <TextType
                text={[
                  "Between models\nand systems.",
                  "I explore where intelligence\nmeets engineering.",
                  "From data and algorithms\nto reliable software."
                ]}
                typingSpeed={45}
                deletingSpeed={25}
                pauseDuration={2500}
                showCursor={true}
                cursorCharacter="|"
                textColors={["var(--ink)", "var(--ink)", "var(--ink)"]}
              />
            </div>
          </h2>
          <div className={styles.bio} data-reveal>
            <p>
              I&apos;m a Computer Science student at The Hong Kong Polytechnic University, with a minor in Applied Mathematics.
            </p>
            <p>
              I build applied AI tools, data pipelines, and web applications, taking projects from an initial idea to a working product.
            </p>
            <p>
              My interests include machine learning, quantitative engineering, FinTech, and reliable software systems.
            </p>
          </div>

          <div className={styles.education} data-reveal>
            <div className={styles.eduMain}>
              <h3 className={styles.eduOrg}>
                The Hong Kong Polytechnic University
              </h3>
              <p className={styles.eduDetail}>BSc (Hons) Computer Science</p>
              <p className={styles.eduDetail}>Minor in Applied Mathematics</p>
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
