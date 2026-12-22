"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SplitRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function SplitReveal({ text, className, delay = 0 }: SplitRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const chars = el.querySelectorAll<HTMLElement>("[data-split-char]");
      if (!chars.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(chars, { opacity: 0 });

        gsap.to(chars, {
          opacity: 1,
          duration: 0.12,
          stagger: 0.0045,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [text, delay] }
  );

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} aria-hidden="true">
          <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
            {Array.from(word).map((ch, cIdx) => (
              <span key={cIdx} data-split-char="" style={{ display: "inline-block" }}>
                {ch}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}
