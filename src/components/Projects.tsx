"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "@/data/projects";
import { fitOrbit, orbitPose } from "./projectOrbit";
import ScrollStack from "./ScrollStack";
import styles from "./Projects.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Clear the compact fixed header, with room for the card focus outline.
const pinTop = 80;
const unfold = 0.78;

export const Projects = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const showAllRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [stack, setStack] = useState(false);

  useGSAP(() => {
    const stage = stageRef.current!;
    const slots = Array.from(stage.querySelectorAll<HTMLElement>("[data-project]"));
    const links = slots.map((slot) => slot.querySelector<HTMLAnchorElement>("a")!);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia("(min-width: 1000px) and (pointer: fine)");
    let disposeOrbit: (() => void) | undefined;
    let frame = 0;
    let stopped = false;
    let geometry = "";

    const refresh = () => requestAnimationFrame(() => {
      if (stopped) return;
      // Skills pins upstream. Measure in document order before applying its pin spacing here.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    function measure() {
      const width = stage.clientWidth;
      const height = window.innerHeight - pinTop - 10;
      const key = `${width}/${height}/${motion.matches}/${desktop.matches}`;
      if (key === geometry) return;
      geometry = key;
      const previous = triggerRef.current;
      const wasPinned = previous?.isActive;
      const previousProgress = previous?.progress ?? 0;
      disposeOrbit?.();
      disposeOrbit = undefined;
      setStack(motion.matches);
      if (!motion.matches || !desktop.matches) {
        if (wasPinned) document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
        refresh();
        return;
      }

      stage.dataset.gallery = "orbit";
      stage.style.setProperty("--orbit-height", `${height}px`);
      let orbit: ReturnType<typeof fitOrbit> = null;
      const minWidth = 246;
      for (let cardWidth = Math.max(minWidth, Math.min(344, Math.round(width * 0.25))); cardWidth >= minWidth; cardWidth = cardWidth === minWidth ? 0 : Math.max(minWidth, cardWidth - 8)) {
        stage.style.setProperty("--orbit-card", `${cardWidth}px`);
        orbit = fitOrbit(width, height, cardWidth, Math.max(...slots.map((slot) => slot.offsetHeight)));
        if (orbit) break;
      }
      if (!orbit) {
        delete stage.dataset.gallery;
        stage.style.removeProperty("--orbit-height");
        stage.style.removeProperty("--orbit-card");
        stage.style.removeProperty("--orbit-card-height");
        if (wasPinned) document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
        refresh();
        return;
      }
      const fitted = orbit;
      // Equal physical card sizes prevent taller captions peeking out of the deck.
      stage.style.setProperty("--orbit-card-height", `${fitted.cardHeight}px`);
      setStack(false);
      let interactive: boolean | undefined;
      let drawnProgress: number | undefined;
      const cursor = { progress: 0 };

      function draw() {
        if (drawnProgress === cursor.progress) return;
        drawnProgress = cursor.progress;
        slots.forEach((slot, index) => {
          const { x, y, rotation } = orbitPose(fitted, index, cursor.progress);
          slot.style.transform = `translate3d(${x.toFixed(3)}px, ${y.toFixed(3)}px, 0) rotate(${rotation.toFixed(3)}deg)`;
          // Rear captions stay covered while the deck is compact, then emerge
          // continuously with the same reversible scroll progress.
          if (index > 0) {
            slot.style.setProperty("--deck-caption-opacity", String(Math.min(1, cursor.progress / 0.18)));
          }
        });
        const expanded = cursor.progress >= 0.999;
        if (interactive === expanded) return;
        interactive = expanded;
        stage.dataset.expanded = String(expanded);
        if (!expanded && links.slice(1).some((link) => link === document.activeElement)) {
          showAllRef.current?.focus({ preventScroll: true });
        }
        slots.slice(1).forEach((slot) => { slot.inert = !expanded; });
      }

      const scope = gsap.context(() => {
        draw();
        // Map the pinned scroll position directly onto the orbital pose. No
        // independent tween clock: reversing scroll reproduces the same deck.
        const sync = (trigger: ScrollTrigger) => {
          cursor.progress = Math.min(1, trigger.progress / unfold);
          draw();
        };
        triggerRef.current = ScrollTrigger.create({
          id: "projects-orbit",
          trigger: stage,
          start: `top ${pinTop}px`,
          end: () => `+=${Math.round(Math.max(840, window.innerHeight * 1.12))}`,
          pin: true,
          anticipatePin: 1,
          onUpdate: sync,
          onRefresh: sync,
        });
      }, stage);

      disposeOrbit = () => {
        scope.revert();
        triggerRef.current = null;
        slots.forEach((slot) => {
          slot.inert = false;
          slot.style.removeProperty("transform");
          slot.style.removeProperty("--deck-caption-opacity");
        });
        delete stage.dataset.gallery;
        delete stage.dataset.expanded;
        stage.style.removeProperty("--orbit-height");
        stage.style.removeProperty("--orbit-card");
        stage.style.removeProperty("--orbit-card-height");
      };
      if (wasPinned) {
        const trigger = triggerRef.current!;
        trigger.refresh();
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * previousProgress, behavior: "instant" });
        ScrollTrigger.update();
      }
      refresh();
    }

    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    desktop.addEventListener("change", schedule);
    if (document.fonts.status === "loading") {
      void document.fonts.ready.then(() => {
        if (stopped) return;
        geometry = "";
        schedule();
      });
    }
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      desktop.removeEventListener("change", schedule);
      disposeOrbit?.();
    };
  }, { scope: stageRef });

  function showAll() {
    const trigger = triggerRef.current;
    if (!trigger) return;
    window.scrollTo({ top: Math.ceil(trigger.start + (trigger.end - trigger.start) * unfold), behavior: "instant" });
    ScrollTrigger.update();
    stageRef.current?.querySelector("a")?.focus({ preventScroll: true });
  }

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className={`container ${styles.headerGrid}`}>
        <p className="eyebrow">04 / Projects</p>
        <h2 id="projects-title" className={styles.heading}>
          Selected <span className={styles.headingAccent}>work.</span>
        </h2>
      </div>

      <div ref={stageRef} className={`container ${styles.stage}`} data-stack={stack || undefined}>
        <button ref={showAllRef} type="button" className={styles.showAll} onClick={showAll} aria-controls="project-cards">Show all five projects</button>
        <ScrollStack enabled={stack} useWindowScroll stackPosition="18%" itemDistance={44} itemStackDistance={13} itemScale={0.015} baseScale={0.94}>
          <ul className={styles.cards} id="project-cards" role="list">
            {PROJECTS.map(({ slug, title, context, href, cover }) => (
              <li key={slug} className={`scroll-stack-card ${styles.slot}`} data-project={slug}>
                {/* Document navigation keeps static-export back/forward independent of RSC prefetch. */}
                <a href={href} className={styles.card} aria-label={`Open ${title}`} aria-describedby={`${slug}-context`}>
                  <div className={styles.media}>
                    <Image
                      src={cover.src}
                      alt=""
                      width={cover.width}
                      height={cover.height}
                      style={{ objectPosition: cover.position }}
                      sizes="(max-width: 720px) calc(100vw - 32px), 420px"
                      loading="eager"
                    />
                  </div>
                  <div className={styles.caption}>
                    <h3>{title}</h3>
                    <p id={`${slug}-context`}>{context}</p>
                    <ArrowUpRight className={styles.arrow} size={16} aria-hidden="true" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </ScrollStack>
      </div>
    </section>
  );
};
