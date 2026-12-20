import type { Step } from "@/lib/types";
import { TalkButton } from "./TalkButton";

const shapes = [
  { d: "M10 2H46A8 8 0 0 1 54 10V36A8 8 0 0 1 46 44H24L12 54V44H10A8 8 0 0 1 2 36V10A8 8 0 0 1 10 2Z", fill: "#F3E8E3", stroke: "#E4D4CE", color: "#35181F", dy: -5 },
  { d: "M10 4H46A8 8 0 0 1 54 12V44A8 8 0 0 1 46 52H10A8 8 0 0 1 2 44V12A8 8 0 0 1 10 4Z", fill: "#CF97A3", color: "#35181F", extra: "M2 15V12A8 8 0 0 1 10 4H46A8 8 0 0 1 54 12V15Z" },
  { d: "M18 3H38Q41 3 42.5 5.6L53 25.4Q54.5 28 53 30.6L42.5 50.4Q41 53 38 53H18Q15 53 13.5 50.4L3 30.6Q1.5 28 3 25.4L13.5 5.6Q15 3 18 3Z", fill: "#8C2B42", color: "#FAF6F1" },
  { d: "M8 5H52L42 28L52 51H8A5 5 0 0 1 3 46V10A5 5 0 0 1 8 5Z", fill: "#35181F", color: "#FAF6F1", dx: -4 },
];

const glyphs = [
  <path key="0" d="M4 5h16v11H9l-5 4z" />,
  <g key="1"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></g>,
  <path key="2" d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  <path key="3" d="M5 21V4M5 4h12l-2.5 4L17 12H5" />,
];

export function Steps({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <section id="process" className="bg-ivory text-ox">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-24 gap-y-12 px-5 py-14 md:px-8 md:py-28">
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
                {!last && <span aria-hidden="true" className="absolute bottom-1.5 left-[27px] top-[62px] w-0.5 rounded-sm bg-line" />}
                <span className="relative inline-flex h-14 w-14 items-center justify-center" style={{ color: sh.color }}>
                  <svg viewBox="0 0 56 56" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
                    <path d={sh.d} fill={sh.fill} stroke={sh.stroke} strokeWidth={sh.stroke ? 1 : undefined} />
                    {sh.extra && <path d={sh.extra} fill="rgba(53,24,31,.1)" />}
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
