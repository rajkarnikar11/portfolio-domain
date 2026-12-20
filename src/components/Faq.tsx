"use client";

import { useRef, useState } from "react";
import type { Faq as FaqItem } from "@/lib/types";

export function Faq({ items }: { items: FaqItem[] }) {
  const [active, setActive] = useState(0);
  const chips = useRef<HTMLDivElement>(null);
  const [dot, setDot] = useState(0);
  const dots = 3;

  const onScroll = () => {
    const el = chips.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return setDot(0);
    setDot(Math.min(dots - 1, Math.round((el.scrollLeft / max) * (dots - 1))));
  };

  const current = items[active];

  return (
    <section id="faqs" className="bg-blush">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 pb-14 pt-14 md:gap-2 md:px-8 md:pb-28 md:pt-[88px]">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">You might be wondering</span>
          <h2 className="m-0 font-head text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[40px] md:tracking-[-0.02em]">FAQ</h2>
        </div>

        <div id="faq" className="mt-1.5 flex flex-col gap-5 md:mt-6 md:gap-6">
          <div className="min-h-[220px] md:min-h-[170px]" aria-live="polite">
            {current && (
              <div className="qp" key={active}>
                <div className="you"><span>{current.question}</span></div>
                <div className="me">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/salil-photo.png" alt="" width={34} height={34} />
                  <span>{current.answer}</span>
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="chips" ref={chips} onScroll={onScroll} role="group" aria-label="Questions">
              {items.map((it, i) => (
                <button key={it.question} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
                  {it.chip || it.question}
                </button>
              ))}
            </div>
            <div aria-hidden="true" className="mt-2 flex justify-center gap-1.5 md:hidden">
              {Array.from({ length: dots }).map((_, i) => (
                <span key={i} className={`dot ${i === dot ? "on" : ""}`} />
              ))}
            </div>
          </div>

          <p className="ask">Something else on your mind? <a href="#contact">Ask me directly →</a></p>
        </div>
      </div>
    </section>
  );
}
