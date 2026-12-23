"use client";

import { useEffect, useRef, useState } from "react";
import type { ProblemCard } from "@/lib/types";
import { Icon } from "./Icon";

function Title({ text }: { text: string }) {
  const lines = text.split("|");
  return (
    <>
      {lines.map((line, i) => {
        const last = i === lines.length - 1;
        const words = line.split(" ");
        const final = words.pop();
        return (
          <span key={i}>
            {i > 0 && <br />}
            {last ? (
              <>
                {words.join(" ")}{words.length ? " " : ""}
                <span className="whitespace-nowrap">
                  <span className="squiggle">
                    <span className="relative z-[1]">{final}</span>
                    <span className="sq-wrap" aria-hidden="true">
                      <svg className="sq-line" viewBox="0 -3 200 26" preserveAspectRatio="none" fill="none" stroke="#A8843F" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
                        <path pathLength={1} d="M3 8 C 50 10, 90 10, 120 8 C 150 6, 162 0, 150 0 C 136 0, 140 16, 160 16 C 174 16, 185 9, 191 1" />
                      </svg>
                    </span>
                  </span>
                  <span className="sqdot" aria-hidden="true" />
                </span>
              </>
            ) : (
              line
            )}
          </span>
        );
      })}
    </>
  );
}

export function Familiar({ title, closing, cards }: { title: string; closing: string; cards: ProblemCard[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = heading.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("sq-go");
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 12;
    setActive(Math.min(cards.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  };

  const goTo = (i: number) => {
    const el = rail.current;
    const first = el?.firstElementChild as HTMLElement | null;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !first || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: reduce ? "auto" : "smooth" });
    setActive(i);
  };

  return (
    <section className="bg-blush">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-0 pb-[52px] pt-14 md:gap-10 md:px-8 md:py-28">
        <div className="flex max-w-[720px] flex-col gap-3 px-6 md:px-0">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">Sound familiar?</span>
          <h2 ref={heading} className="m-0 font-head text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">
            <Title text={title} />
          </h2>
        </div>

        <div
          ref={rail}
          onScroll={onScroll}
          className="rail flex scroll-px-6 snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 pt-1 md:grid md:snap-none md:gap-5 md:overflow-visible md:p-0 md:[grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]"
        >
          {cards.map((c, i) => (
            <div key={c.title} className="pc-card">
              <div className="pc-top">
                <span className="pc-num">
                  <span className="pc-rule" aria-hidden="true" />
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pc-ic" aria-hidden="true">
                  <Icon name={c.icon} size={48} />
                </span>
              </div>
              <h3 className="m-0 font-head text-[20px] font-semibold md:text-[21px]">{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center md:hidden" role="group" aria-label="Choose a card">
          {cards.map((c, i) => (
            <button
              key={c.title}
              type="button"
              className="dot-btn"
              data-track-label="Cards carousel dot"
              aria-label={`Show card ${i + 1} of ${cards.length}: ${c.title}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span className={`dot ${i === active ? "on" : ""}`} />
            </button>
          ))}
        </div>

        <p className="m-0 px-6 font-head text-[16px] font-medium md:px-0 md:text-[22px]">{closing}</p>
      </div>
    </section>
  );
}
