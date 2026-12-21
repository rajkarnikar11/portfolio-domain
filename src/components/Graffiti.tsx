import type { CSSProperties, ReactNode } from "react";

/* Faint hand-drawn doodles behind a section's content. Drop <Graffiti set="…" /> as the
   first child of a section that has `relative isolate`: the layer sits at -z-10, so it
   paints above the section background but under everything else. */

type Shape = "star" | "squiggle" | "crown" | "arrow" | "spiral" | "heart" | "spark" | "zigzag" | "bolt" | "drip";
type Tone = "ox" | "wine" | "gold";

const shapes: Record<Shape, ReactNode> = {
  star: <path d="M50 8L61 38L93 39L68 58L77 90L50 71L23 90L32 58L7 39L39 38Z" />,
  squiggle: <path d="M4 50C14 20 24 80 34 50S54 20 64 50S84 80 96 50" />,
  crown: <><path d="M10 74L18 30L35 55L50 20L65 55L82 30L90 74Z" /><path d="M12 86H88" /><circle cx="50" cy="12" r="3" /></>,
  arrow: <><path d="M8 82C26 22 66 18 86 46" /><path d="M70 42L87 47L82 30" /></>,
  spiral: <path d="M50 50c4-2 8 2 6 6c-3 6-12 4-13-3c-1-10 12-15 20-8c10 9 3 25-10 25c-16 0-24-17-15-30c10-14 33-12 40 4c7 16-4 34-22 36" />,
  heart: <path d="M50 86C10 60 8 30 28 22C40 17 48 26 50 35C52 26 60 17 72 22C92 30 90 60 50 86Z" />,
  spark: <path d="M50 8V92M14 28L86 72M86 28L14 72" />,
  zigzag: <path d="M4 60L18 40L32 60L46 40L60 60L74 40L88 60L96 48" />,
  bolt: <path d="M58 5L24 55H50L40 95L78 40H52Z" />,
  drip: <><path d="M8 30C38 21 68 23 94 30" /><path d="M28 27V54M54 25V70M76 27V46" /><circle cx="28" cy="60" r="3" /><circle cx="54" cy="76" r="3" /><circle cx="76" cy="52" r="3" /></>,
};

const tones: Record<Tone, { color: string; opacity: number }> = {
  ox: { color: "#35181F", opacity: 0.08 },
  wine: { color: "#8C2B42", opacity: 0.11 },
  gold: { color: "#A8843F", opacity: 0.2 },
};

type Mark = { s: Shape; x: string; y: string; size: number; rot?: number; tone?: Tone; desktop?: boolean };

const sets = {
  hero: [
    { s: "crown", x: "84%", y: "2%", size: 90, rot: 12, tone: "gold" },
    { s: "squiggle", x: "-2%", y: "88%", size: 130, rot: -8, tone: "wine" },
    { s: "spark", x: "46%", y: "4%", size: 46, rot: 10, tone: "ox", desktop: true },
    { s: "spiral", x: "52%", y: "72%", size: 80, tone: "ox", desktop: true },
  ],
  familiar: [
    { s: "heart", x: "90%", y: "8%", size: 80, rot: 14, tone: "wine" },
    { s: "zigzag", x: "2%", y: "86%", size: 120, rot: -6, tone: "ox" },
    { s: "spark", x: "68%", y: "88%", size: 44, tone: "gold", desktop: true },
  ],
  services: [
    { s: "arrow", x: "88%", y: "4%", size: 100, rot: 8, tone: "wine" },
    { s: "star", x: "-1%", y: "42%", size: 70, rot: -14, tone: "gold", desktop: true },
    { s: "drip", x: "58%", y: "92%", size: 120, tone: "ox" },
  ],
  work: [
    { s: "bolt", x: "93%", y: "18%", size: 70, rot: 12, tone: "gold" },
    { s: "squiggle", x: "-1%", y: "6%", size: 110, rot: 10, tone: "ox", desktop: true },
    { s: "spiral", x: "84%", y: "86%", size: 80, tone: "wine" },
  ],
  audience: [
    { s: "crown", x: "3%", y: "10%", size: 70, rot: -12, tone: "wine", desktop: true },
    { s: "star", x: "91%", y: "78%", size: 70, rot: 18, tone: "ox" },
  ],
  about: [
    { s: "spark", x: "1%", y: "6%", size: 46, rot: -8, tone: "gold" },
    { s: "drip", x: "38%", y: "3%", size: 110, rot: -3, tone: "wine", desktop: true },
    { s: "heart", x: "4%", y: "90%", size: 56, rot: -16, tone: "ox" },
  ],
  fix: [
    { s: "star", x: "93%", y: "6%", size: 76, rot: 14, tone: "wine" },
    { s: "zigzag", x: "2%", y: "92%", size: 120, rot: 6, tone: "gold" },
    { s: "spiral", x: "50%", y: "3%", size: 70, tone: "ox", desktop: true },
  ],
  steps: [
    { s: "arrow", x: "1%", y: "5%", size: 90, rot: -20, tone: "ox" },
    { s: "crown", x: "91%", y: "84%", size: 76, rot: 10, tone: "gold" },
  ],
  faq: [
    { s: "squiggle", x: "86%", y: "6%", size: 120, rot: -10, tone: "wine" },
    { s: "bolt", x: "3%", y: "72%", size: 64, rot: -12, tone: "ox", desktop: true },
  ],
  contact: [
    { s: "star", x: "1%", y: "2%", size: 60, rot: -10, tone: "wine", desktop: true },
    { s: "heart", x: "94%", y: "86%", size: 60, rot: 14, tone: "gold" },
  ],
} satisfies Record<string, Mark[]>;

export function Graffiti({ set }: { set: keyof typeof sets }) {
  const filterId = `gfBrush-${set}`;
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <svg width="0" height="0" className="absolute">
        <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
      </svg>
      {(sets[set] as Mark[]).map((m, i) => {
        const t = tones[m.tone ?? "ox"];
        const style: CSSProperties = {
          left: m.x,
          top: m.y,
          width: m.size,
          height: m.size,
          rotate: `${m.rot ?? 0}deg`,
          color: t.color,
          opacity: t.opacity,
        };
        return (
          <svg
            key={i}
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${filterId})`}
            className={`absolute overflow-visible ${m.desktop ? "max-md:hidden" : ""}`}
            style={style}
          >
            {shapes[m.s]}
          </svg>
        );
      })}
    </span>
  );
}
