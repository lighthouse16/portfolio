"use client";

import { useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./ScrollAnimations.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function resolveHashTarget(hash: string): HTMLElement | null {
  if (!hash || hash === "#") return null;
  const id = decodeURIComponent(hash.slice(1));
  return document.getElementById(id);
}

function getHeaderOffset(): number {
  const value = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  return Number.isFinite(value) ? value : 92;
}

function scrollToTarget(el: HTMLElement, behavior: ScrollBehavior) {
  el.scrollIntoView({ behavior, block: "start" });
  ScrollTrigger.update();
}

export const ScrollAnimations = () => {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let raf3 = 0;

    const cancel = () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      cancelAnimationFrame(raf3);
    };

    const userEvents: (keyof WindowEventMap)[] = ["wheel", "touchstart", "keydown"];
    const onUserInteract = () => cancel();
    userEvents.forEach((evt) => window.addEventListener(evt, onUserInteract, { passive: true, once: true }));

    const alignToHash = (hash: string, isInitial: boolean) => {
      const target = resolveHashTarget(hash);
      if (!target || cancelled) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior: ScrollBehavior = isInitial || reduceMotion ? "instant" : "smooth";

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      scrollToTarget(target, behavior);

      // Verify alignment after pin-spacers settle for one frame on initial/cross-route navigation.
      if (isInitial) {
        raf3 = requestAnimationFrame(() => {
          if (cancelled) return;
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
          const style = getComputedStyle(target);
          const marginTop = parseFloat(style.scrollMarginTop) || 0;
          const expectedTop = getHeaderOffset() - marginTop;
          const actualTop = target.getBoundingClientRect().top;
          if (Math.abs(actualTop - expectedTop) > 12) {
            scrollToTarget(target, "instant");
          }
        });
      }
    };

    if (window.location.hash) {
      const currentHash = window.location.hash;
      const runAfterReady = () => {
        if (cancelled) return;
        // Two frames let React effects and GSAP ScrollTrigger pins (Skills, Projects) mount.
        raf1 = requestAnimationFrame(() => {
          if (cancelled) return;
          raf2 = requestAnimationFrame(() => alignToHash(currentHash, true));
        });
      };

      if (document.fonts && document.fonts.status === "loading") {
        void document.fonts.ready.then(runAfterReady);
      } else {
        runAfterReady();
      }
    }

    const onHashChange = () => {
      cancelled = false;
      alignToHash(window.location.hash, false);
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      cancel();
      window.removeEventListener("hashchange", onHashChange);
      userEvents.forEach((evt) => window.removeEventListener(evt, onUserInteract));
    };
  }, [pathname]);

  useGSAP(() => {
    /* ── progress bar ── */
    gsap.to(barRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });

    /* ── batch reveal for .reveal elements ── */
    ScrollTrigger.batch(".reveal", {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "power2.out",
          overwrite: true,
        });
      },
      start: "top 88%",
      once: true,
    });

    /* ── respect reduced motion ── */
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.globalTimeline.clear();
    });
  });

  return <div ref={barRef} className={styles.bar} />;
};
