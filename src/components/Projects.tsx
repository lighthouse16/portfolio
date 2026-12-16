"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, ChartNoAxesColumnIncreasing, Mouse } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "@/data/projects";
import { orbitPose, orbitStep } from "./projectOrbit";
import styles from "./Projects.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const pinTop = 84;
const travel = 0.93;
const last = PROJECTS.length - 1;
const dotOrder = [3, 4, 0, 1, 2];

export const Projects = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const activeRef = useRef(0);
  const focusActive = useRef(false);
  const [active, setActive] = useState(0);
  const [orbit, setOrbit] = useState(false);

  useLayoutEffect(() => {
    if (!focusActive.current) return;
    focusActive.current = false;
    stageRef.current?.querySelector<HTMLAnchorElement>('[data-active="true"] a')?.focus({ preventScroll: true });
  }, [active]);

  useGSAP(() => {
    const stage = stageRef.current!;
    const slots = Array.from(stage.querySelectorAll<HTMLElement>("[data-project]"));
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia("(min-width: 1000px) and (min-height: 700px) and (pointer: fine)");
    let dispose: (() => void) | undefined;
    let frame = 0;
    let stopped = false;
    let geometry = "";

    function refresh() {
      if (stopped) return;
      // The upstream Skills pin contributes to the gallery's document position.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }

    function measure() {
      const height = window.innerHeight;
      const key = `${document.documentElement.clientWidth}/${height}/${desktop.matches}/${motion.matches}`;
      if (key === geometry) return;
      geometry = key;
      const previous = triggerRef.current;
      const restoreProgress = previous?.isActive ? previous.progress : null;
      const focused = document.activeElement;
      dispose?.();
      dispose = undefined;

      function staticLayout() {
        setOrbit(false);
        if (restoreProgress !== null) {
          stage.scrollIntoView({ block: "start", behavior: "instant" });
          if (focused && controlsRef.current?.contains(focused)) {
            slots[activeRef.current].querySelector("a")?.focus({ preventScroll: true });
          }
        }
        requestAnimationFrame(refresh);
      }

      if (!motion.matches || !desktop.matches) {
        staticLayout();
        return;
      }

      stage.dataset.gallery = "orbit";
      const cardWidth = slots[0].offsetWidth;
      const step = orbitStep(stage.clientWidth, cardWidth);
      const cardHeight = Math.max(...slots.map((slot) => slot.offsetHeight));
      stage.style.setProperty("--orbit-height", `${cardHeight + 20}px`);

      if (stage.offsetHeight > height - pinTop - 8) {
        delete stage.dataset.gallery;
        stage.style.removeProperty("--orbit-height");
        staticLayout();
        return;
      }

      setOrbit(true);
      stage.style.setProperty("--side-caption", `${Math.max(132, step - cardWidth * 0.055)}px`);
      const cursor = { position: 0 };
      let previousPosition = -1;

      function draw() {
        if (cursor.position === previousPosition) return;
        previousPosition = cursor.position;
        const next = Math.round(cursor.position);
        if (activeRef.current !== next) {
          focusActive.current ||= slots[activeRef.current].contains(document.activeElement);
          activeRef.current = next;
          setActive(next);
        }
        slots.forEach((slot, index) => {
          const pose = orbitPose(index, cursor.position, slots.length, step);
          slot.style.transform = `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, 0) rotate(${pose.rotation.toFixed(2)}deg) scale(${pose.scale.toFixed(4)})`;
          slot.style.opacity = pose.opacity.toFixed(3);
          slot.style.zIndex = String(pose.layer);
          if (slot.dataset.side !== pose.side) slot.dataset.side = pose.side;
        });
      }

      const scope = gsap.context(() => {
        draw();
        const timeline = gsap.timeline({
          onUpdate: draw,
          scrollTrigger: {
            id: "projects-orbit",
            trigger: stage,
            start: `top ${pinTop}px`,
            end: `+=${last * Math.round(Math.max(220, Math.min(300, height / 3)))}`,
            pin: true,
            scrub: 0.18,
          },
        });
        timeline.to(cursor, { position: last, duration: travel, ease: "none" });
        timeline.to(cursor, { position: last, duration: 1 - travel });
        triggerRef.current = timeline.scrollTrigger!;
      }, stage);

      dispose = () => {
        scope.revert();
        triggerRef.current = null;
        delete stage.dataset.gallery;
        stage.style.removeProperty("--orbit-height");
        stage.style.removeProperty("--side-caption");
        slots.forEach((slot) => {
          delete slot.dataset.side;
          slot.style.removeProperty("transform");
          slot.style.removeProperty("opacity");
          slot.style.removeProperty("z-index");
        });
      };

      if (restoreProgress !== null) {
        refresh();
        const trigger = triggerRef.current!;
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * restoreProgress, behavior: "instant" });
        ScrollTrigger.update();
        trigger.getTween()?.progress(1);
        if (focused instanceof HTMLElement && stage.contains(focused)) focused.focus({ preventScroll: true });
      } else {
        requestAnimationFrame(refresh);
      }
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
      dispose?.();
    };
  }, { scope: stageRef });

  function select(index: number) {
    const trigger = triggerRef.current;
    if (!trigger || index < 0 || index > last) return;
    const target = Math.ceil(trigger.start + (trigger.end - trigger.start) * travel * index / last);
    window.scrollTo({ top: target, behavior: "instant" });
    ScrollTrigger.update();
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!orbit || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const targets = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: last };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    select(targets[event.key as keyof typeof targets]);
  }

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className={`container ${styles.headerGrid}`}>
        <p className="eyebrow">04 / Projects</p>
        <h2 id="projects-title" className={styles.heading}>
          Selected <span className={styles.headingAccent}>work.</span>
        </h2>
      </div>

      <div ref={stageRef} className={`container ${styles.stage}`} onKeyDown={handleKeys}>
        <ul className={styles.cards} id="project-cards" role="list">
          {PROJECTS.map(({ slug, title, year, credit, category, href, image, summary, technical, evidence, tags }, index) => {
            const isActive = !orbit || index === active;
            return (
              <li key={slug} className={styles.slot} data-project={slug} data-active={isActive} aria-hidden={!isActive || undefined}>
                <a href={href} className={styles.card} aria-label={`Open ${title}`} tabIndex={isActive ? undefined : -1}>
                  <div className={styles.media}>
                    <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
                      sizes="(max-width: 700px) calc(100vw - 32px), 500px" loading="eager" />
                  </div>
                  <div className={styles.caption}>
                    <div className={styles.cardTitle}>
                      <h3>{title}</h3>
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </div>
                    <p className={styles.meta}>{credit} <span aria-hidden="true">·</span> {year}</p>
                    <p className={styles.summary}>{summary}</p>
                    <div className={styles.proof}>
                      <ChartNoAxesColumnIncreasing size={16} aria-hidden="true" />
                      <ul className={styles.evidence} aria-label="Project evidence">
                        {evidence.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                    <div className={styles.details}>
                      <p className={styles.meta}>{category}</p>
                      <p className={styles.technical}>{technical}</p>
                      <ul className={styles.tags} aria-label="Skills">
                        {tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                    </div>
                  </div>
                </a>
                <button className={styles.sideSelect} type="button" tabIndex={-1} aria-hidden="true"
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => select(index)} />
              </li>
            );
          })}
        </ul>
        <nav ref={controlsRef} className={styles.controls} aria-label="Project gallery">
          <div className={styles.pagination}>
            {dotOrder.map((index) => {
              const { slug, title } = PROJECTS[index];
              return (
                <button key={slug} type="button" className={styles.dot}
                  aria-label={`Show ${title}`} aria-current={index === active ? "true" : undefined}
                  aria-controls="project-cards" onClick={() => select(index)} />
              );
            })}
          </div>
          <p className={styles.scrollCue}><Mouse size={23} strokeWidth={1.4} aria-hidden="true" /> Scroll to explore projects</p>
          <span className={styles.status} aria-live="polite">{PROJECTS[active].title}, {active + 1} of {PROJECTS.length}</span>
        </nav>
      </div>

    </section>
  );
};
