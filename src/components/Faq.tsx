"use client";

import { useRef, useState } from "react";
import type { Faq as FaqItem } from "@/lib/types";

export function Faq({ items }: { items: FaqItem[] }) {
  const [active, setActive] = useState(0);
  const chips = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const pairs = useRef<(HTMLDivElement | null)[]>([]);
  const lock = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [dot, setDot] = useState(0);
  const dots = 3;

  const onChipsScroll = () => {
    const el = chips.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return setDot(0);
    setDot(Math.min(dots - 1, Math.round((el.scrollLeft / max) * (dots - 1))));
  };

  const motion = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const goToDot = (i: number) => {
    const el = chips.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (max * i) / (dots - 1), behavior: motion() });
    setDot(i);
  };

  // Keep the active tab visible in the horizontal chip row without scrolling the page.
  const revealChip = (i: number) => {
    const row = chips.current;
    const btn = row?.children[i] as HTMLElement | undefined;
    if (!row || !btn || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: btn.offsetLeft - row.offsetLeft - 16, behavior: motion() });
  };

  const go = (i: number) => {
    const box = log.current;
    const pair = pairs.current[i];
    if (!box || !pair) return;
    setActive(i);
    revealChip(i);
    // Suppress scroll-spy while the smooth scroll runs, so the tab doesn't flicker.
    if (lock.current) clearTimeout(lock.current);
    lock.current = setTimeout(() => (lock.current = null), 700);
    box.scrollTo({ top: pair.offsetTop - 12, behavior: motion() });
  };

  const onLogScroll = () => {
    const box = log.current;
    if (!box) return;
    if (lock.current) {
      clearTimeout(lock.current);
      lock.current = setTimeout(() => (lock.current = null), 150);
      return;
    }
    let next = 0;
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 4) {
      next = items.length - 1;
    } else {
      const line = box.scrollTop + box.clientHeight * 0.35;
      pairs.current.forEach((p, i) => {
        if (p && p.offsetTop <= line) next = i;
      });
    }
    if (next !== active) {
      setActive(next);
      revealChip(next);
    }
  };

  return (
    <section id="faqs" className="bg-blush">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 pb-14 pt-14 md:gap-2 md:px-8 md:pb-28 md:pt-[88px]">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">You might be wondering</span>
          <h2 className="m-0 font-head text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[40px] md:tracking-[-0.02em]">FAQ</h2>
        </div>

        <div id="faq" className="mt-1.5 flex flex-col gap-3 md:mt-6 md:gap-4">
          <div className="log" ref={log} onScroll={onLogScroll} tabIndex={0} aria-label="FAQ conversation">
            {items.map((it, i) => (
              <div className="qp" key={it.question} ref={(el) => { pairs.current[i] = el; }}>
                <div className="you"><span>{it.question}</span></div>
                <div className="me">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/salil-photo.png" alt="" width={34} height={34} />
                  <span>{it.answer}</span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="chips" ref={chips} onScroll={onChipsScroll} role="group" aria-label="Jump to question">
              {items.map((it, i) => (
                <button key={it.question} type="button" data-track-event="faq-open" data-track-label={it.chip || it.question} aria-pressed={active === i} onClick={() => go(i)}>
                  {it.chip || it.question}
                </button>
              ))}
            </div>
            <div className="mt-1 flex justify-center md:hidden" role="group" aria-label="Scroll questions">
              {Array.from({ length: dots }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className="dot-btn"
                  data-track-label="FAQ carousel dot"
                  aria-label={`Show question set ${i + 1} of ${dots}`}
                  aria-current={i === dot ? "true" : undefined}
                  onClick={() => goToDot(i)}
                >
                  <span className={`dot ${i === dot ? "on" : ""}`} />
                </button>
              ))}
            </div>
          </div>

          <p className="ask">Something else on your mind? <a href="#contact">
              Ask me directly
              <svg className="ul" viewBox="0 0 100 8" preserveAspectRatio="none" fill="none" stroke="#8C2B42" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path vectorEffect="non-scaling-stroke" d="M2 5.5C32 1.5 66 7 98 3" />
              </svg>
            </a>
            <svg className="arr" width="1.7em" height="1em" viewBox="0 0 38 22" fill="none" stroke="#8C2B42" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12C6 9 9 9 13 11.5C17 14 21 13.5 25 11.5C28 10.2 31.5 10.2 35 10.5" />
              <path d="M28.5 4.5C31 6.6 33.1 8.6 35.5 10.5C33.1 12.3 31.1 14 28.7 16.5" />
            </svg>
          </p>
        </div>
      </div>
    </section>
  );
}
