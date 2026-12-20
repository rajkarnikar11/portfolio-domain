"use client";

import { useEffect, useRef } from "react";

const EASE = 0.12;
// Glint travel in SVG units, relative to where it sits in salil-bust.svg.
// Pointer far left/top -> min, far right/bottom -> max.
const RANGE_X: [number, number] = [-20, 90];
const RANGE_Y: [number, number] = [-12, 60];

const lerp = ([a, b]: [number, number], t: number) => a + (b - a) * t;

/**
 * Masked portrait bust (public/salil-bust.svg). The glint baked into each
 * sunglass lens is painted over, and a copy of it slides across the lens
 * toward the pointer, wherever it is on the page. The overlay SVG shares the
 * mask's viewBox and fit (center bottom / contain), so it stays aligned.
 */
export function Bust({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const render = () => {
      cur.x += (target.x - cur.x) * EASE;
      cur.y += (target.y - cur.y) * EASE;
      el.style.setProperty("--gx", `${cur.x.toFixed(2)}px`);
      el.style.setProperty("--gy", `${cur.y.toFixed(2)}px`);
      const settled = Math.abs(target.x - cur.x) < 0.05 && Math.abs(target.y - cur.y) < 0.05;
      raf = settled ? 0 : requestAnimationFrame(render);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      // the glasses sit about 48% across and 40% down the portrait; measured
      // against the viewport so the whole page drives the full range
      const nx = (e.clientX - (r.left + r.width * 0.48)) / (window.innerWidth / 2);
      const ny = (e.clientY - (r.top + r.height * 0.4)) / (window.innerHeight / 2);
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      target.x = lerp(RANGE_X, (clamp(nx) + 1) / 2);
      target.y = lerp(RANGE_Y, (clamp(ny) + 1) / 2);
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className={className} role="img" aria-label="Portrait of Salil Rajkarnikar" style={{ transform: "rotate(4deg)" }}>
      <div className="bust-layer" />
      <svg className="bust-glare" viewBox="0 0 1977 1410" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <clipPath id="bust-lens-l">
            <ellipse cx="847" cy="563" rx="86" ry="64" />
          </clipPath>
          <clipPath id="bust-lens-r">
            <ellipse cx="1071" cy="570" rx="96" ry="66" />
          </clipPath>
          <g id="bust-glint">
            <rect x="-27" y="-11" width="54" height="22" rx="11" fillOpacity=".35" />
            <rect x="-22" y="-7" width="44" height="14" rx="7" fillOpacity=".8" />
          </g>
        </defs>
        {/* paint over the glints baked into the portrait */}
        <g fill="#35181f">
          <rect x="-30" y="-13" width="60" height="26" rx="13" transform="translate(810 531) rotate(-48)" />
          <rect x="-34" y="-14" width="68" height="28" rx="14" transform="translate(1043.5 537) rotate(-50)" />
        </g>
        <g fill="#f3e8e3">
          <g clipPath="url(#bust-lens-l)">
            <g className="glint-move">
              <use href="#bust-glint" transform="translate(810 531) rotate(-48)" />
            </g>
          </g>
          <g clipPath="url(#bust-lens-r)">
            <g className="glint-move">
              <use href="#bust-glint" transform="translate(1043.5 537) rotate(-50)" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
