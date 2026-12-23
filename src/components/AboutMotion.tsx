"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Scroll animation for the About card. Server-rendered children pass straight through,
 * so this is the only client code. It renders the existing .ab-wrap box (no extra layout).
 * GSAP sets every starting position itself: with JS off, or reduced motion on, nothing runs
 * and the card is simply complete.
 */
export function AboutMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          phone: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const desktop = Boolean(context.conditions?.desktop);
          const el = root.current;
          if (!el) return;

          // 1. Surname: both layers drift in from the right, tied to scroll (reverses on the way up).
          gsap.fromTo(
            ".surname",
            { x: desktop ? 72 : 48 },
            {
              x: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ".surname-solid",
                start: "top bottom",
                endTrigger: el,
                end: desktop ? "center center" : "bottom 92%",
                scrub: 0.4,
              },
            }
          );

          // Already on screen (reload or rotated phone): leave the rest finished.
          if (el.getBoundingClientRect().top < window.innerHeight) return;

          const intro = gsap.timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: { trigger: ".name-mask", start: "bottom 85%", once: true },
          });
          // 2. SALIL: letters rise from behind the mask edge.
          intro.from(".letter", { yPercent: 105, duration: 0.6, stagger: 0.045 }, 0);
          if (desktop) {
            intro
              // 3. Photo rises (no fade, or the surname shows through the suit).
              .from(".portrait", { y: 28, duration: 0.8 }, 0.15)
              // 4. Value cards.
              .from(".value-card", { y: 10, opacity: 0, duration: 0.35, ease: "power2.out", stagger: 0.06 }, 0.3);
          }
        }
      );

      // Web fonts change the card's height; re-measure once they are in.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
