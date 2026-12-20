"use client";

import { useRef, useState } from "react";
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
                <span className="squiggle">{final}</span>
                <span className="sqdot" aria-hidden="true" />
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

  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 12;
    setActive(Math.min(cards.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  };

  return (
    <section className="bg-blush">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-0 pb-[52px] pt-14 md:gap-10 md:px-8 md:py-28">
        <div className="flex max-w-[720px] flex-col gap-3 px-5 md:px-0">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">Sound familiar?</span>
          <h2 className="m-0 font-head text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">
            <Title text={title} />
          </h2>
        </div>

        <div
          ref={rail}
          onScroll={onScroll}
          className="rail flex scroll-px-5 snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 pt-1 md:grid md:snap-none md:gap-5 md:overflow-visible md:p-0 md:[grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]"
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

        <div className="flex justify-center gap-1.5 md:hidden" aria-hidden="true">
          {cards.map((c, i) => (
            <span key={c.title} className={`dot ${i === active ? "on" : ""}`} />
          ))}
        </div>

        <p className="m-0 px-5 font-head text-[16px] font-medium md:px-0 md:text-[22px]">{closing}</p>
      </div>
    </section>
  );
}
