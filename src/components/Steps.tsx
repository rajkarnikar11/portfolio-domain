import type { Step } from "@/lib/types";
import { TalkButton } from "./TalkButton";

// Badges keep their flat shapes; a fine pen line, slightly off-register, gives the hand-drawn feel.
const shapes = [
  { d: "M10 2H46A8 8 0 0 1 54 10V36A8 8 0 0 1 46 44H24L12 54V44H10A8 8 0 0 1 2 36V10A8 8 0 0 1 10 2Z", fill: "#F3E8E3", stroke: "#E4D4CE", color: "#35181F", dy: -5 },
  { d: "M10 4H46A8 8 0 0 1 54 12V44A8 8 0 0 1 46 52H10A8 8 0 0 1 2 44V12A8 8 0 0 1 10 4Z", fill: "#CF97A3", color: "#35181F", extra: "M2 15V12A8 8 0 0 1 10 4H46A8 8 0 0 1 54 12V15Z" },
  { d: "M18 3H38Q41 3 42.5 5.6L53 25.4Q54.5 28 53 30.6L42.5 50.4Q41 53 38 53H18Q15 53 13.5 50.4L3 30.6Q1.5 28 3 25.4L13.5 5.6Q15 3 18 3Z", fill: "#8C2B42", color: "#FAF6F1" },
  { d: "M8 5H52L42 28L52 51H8A5 5 0 0 1 3 46V10A5 5 0 0 1 8 5Z", fill: "#35181F", color: "#FAF6F1", dx: -4 },
];

// Icons with a barely-there hand curve.
const glyphs = [
  <path key="0" d="M4 5c5-.3 11-.3 16 0c.2 3.7.2 7.3 0 11c-3.7-.1-7.3-.1-11 0l-5 4c-.2-5-.2-10 0-15Z" />,
  <g key="1"><path d="M5 4c4.7-.3 9.3-.3 14 0q2 0 2 2c.2 4 .2 8 0 12q0 2-2 2c-4.7.2-9.3.2-14 0q-2 0-2-2c-.2-4-.2-8 0-12q0-2 2-2Z" /><path d="M3 9.1c6-.4 12-.3 18-.1M9 9c-.2 3.7-.2 7.3 0 11" /></g>,
  <path key="2" d="M8 8q-1.7 2.3-4 4q2.3 1.7 4 4M16 8q1.7 2.3 4 4q-2.3 1.7-4 4M13.5 5q-1.200 7.1-3 14" />,
  <path key="3" d="M5 21c-.2-5.7-.2-11.3 0-17M5 4c4-.3 8-.3 12 0l-2.5 4l2.5 4c-4-.3-8-.3-12 0" />,
];

// Connectors: one confident stroke with a slight bow.
const connectors = ["M12 1C10.5 30 10.8 68 12.3 99", "M12 1C13.5 32 13.2 70 11.7 99", "M12.3 1C11 28 11 66 12 99"];

export function Steps({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <section id="process" className="bg-ivory text-ox">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-24 gap-y-12 px-6 py-14 md:px-8 md:py-28">
        <div className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-5">
          <span className="font-mono text-[12px] tracking-[.04em] text-wine md:text-[14px]">Step by step</span>
          <h2 className="m-0 font-head text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">{title}</h2>
          <TalkButton className="self-start" />
        </div>
        <ol className="m-0 flex flex-[1_1_420px] list-none flex-col p-0">
          {steps.map((st, i) => {
            const sh = shapes[i % shapes.length];
            const last = i === steps.length - 1;
            return (
              <li key={st.title} className={`relative grid grid-cols-[56px_1fr] gap-7 ${last ? "" : "pb-11"}`}>
                {!last && (
                  <svg viewBox="0 0 24 100" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="absolute left-4 top-[62px] h-[calc(100%-68px)] w-6 overflow-visible text-line">
                    <path vectorEffect="non-scaling-stroke" d={connectors[i % connectors.length]} />
                  </svg>
                )}
                <span className="relative inline-flex h-14 w-14 items-center justify-center" style={{ color: sh.color }}>
                  <svg viewBox="0 0 56 56" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
                    <path d={sh.d} fill={sh.fill} />
                    {sh.extra && <path d={sh.extra} fill="rgba(53,24,31,.1)" />}
                    <path d={sh.d} fill="none" stroke={sh.stroke ?? sh.fill} strokeWidth="1" transform="rotate(-4 28 28)" />
                  </svg>
                  <svg
                    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                    style={{ position: "relative", transform: `translate(${sh.dx ?? 0}px, ${sh.dy ?? 0}px)` }}
                  >
                    {glyphs[i % glyphs.length]}
                  </svg>
                </span>
                <div className="flex flex-col gap-1.5 pt-1">
                  <span className="font-mono text-[12px] tracking-[.04em] text-wine">{st.kicker}</span>
                  <h3 className="m-0 font-head text-[22px] font-semibold leading-tight">{st.title}</h3>
                  <p className="m-0 max-w-[440px] text-[16px] leading-[1.6] text-mute">{st.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
