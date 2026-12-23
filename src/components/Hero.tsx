"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import TrueFocus from "./TrueFocus";
import styles from "./Hero.module.css";

export const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.frame}`}>
        <motion.div
          className={styles.copy}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
          }}
        >
          <div className={styles.kicker}>
            <span className={styles.kickerName}>Hai Dang Trinh</span>
            <span className={styles.kickerSep} aria-hidden="true" />
            <span className={styles.kickerAffiliation}>Computer Science @ PolyU</span>
          </div>

          <h1 id="hero-title" className={styles.title}>
            <TrueFocus
              sentence="Applied AI|Backend|Data"
              separator="|"
              manualMode={false}
              blurAmount={5}
              colors={["var(--blue)", "var(--red)", "var(--green)"]}
              glowColors={[
                "rgba(66, 133, 244, 0.4)",
                "rgba(234, 67, 53, 0.4)",
                "rgba(52, 168, 83, 0.4)"
              ]}
              animationDuration={0.6}
              pauseBetweenAnimations={1.5}
            />
          </h1>

          <motion.div
            className={styles.explore}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.8 } } }}
          >
            <Link href="/#about" aria-label="Explore about me">
              <span className={styles.exploreText}>Explore</span>
              <ArrowDown className={styles.exploreIcon} />
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};
