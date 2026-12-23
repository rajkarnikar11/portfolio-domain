import type { Mockup, SiteSettings } from "@/lib/types";
import { TalkButton } from "./TalkButton";
import { yearsOfExperience } from "@/lib/experience";

const chips: { label: string; mockup: Mockup; path: React.ReactNode }[] = [
  { label: "Cafés", mockup: "cafe", path: <><path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="currentColor" /><path d="M17 10h2a2 2 0 0 1 0 4h-2" /><path d="M8 3v2M12 3v2" /></> },
  { label: "Bars", mockup: "bar", path: <><path d="M5 4h14l-7 8z" fill="currentColor" /><path d="M12 12v8M8 20h8" /></> },
  { label: "Shops", mockup: "shop", path: <><path d="M5 8h14l-1 12H6z" fill="currentColor" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></> },
  {
    label: "Studios",
    mockup: "studio",
    path: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" fill="currentColor" />
        <circle cx="8" cy="10" r="1.3" fill="#FAF6F1" stroke="none" />
        <circle cx="12" cy="7" r="1.3" fill="#FAF6F1" stroke="none" />
        <circle cx="16" cy="10" r="1.3" fill="#FAF6F1" stroke="none" />
      </>
    ),
  },
];

export function Hero({ s }: { s: SiteSettings }) {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-14 gap-y-8 px-6 pt-9 pb-12 md:px-8 md:pt-24 md:pb-28"
    >
      <div className="flex min-w-0 flex-[1.4_1_480px] flex-col gap-[22px] md:gap-7">
        <span className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 self-start font-mono text-[12px] text-ox md:-mb-3 md:gap-x-4 md:gap-y-2 md:text-[13px]">
          {chips.map((c) => (
            <a
              key={c.label}
              href={`#who-${c.mockup}`}
              className="hchip inline-flex items-center gap-1.5 text-inherit no-underline"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {c.path}
              </svg>
              {c.label}
            </a>
          ))}
        </span>

        <h1 className="m-0 font-head text-[clamp(34px,calc(9vw+6px),40px)] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[clamp(40px,4.4vw,60px)] md:leading-[1.06]">
          {s.heroTitle} <span className="text-wine">{s.heroTitleAccent}</span>
        </h1>
        <p className="m-0 max-w-[560px] text-[17px] leading-[1.6] text-mute md:text-[20px]">{s.heroText}</p>

        <div className="flex flex-wrap gap-3">
          <TalkButton className="max-md:w-full" />
        </div>

        <div className="flex max-w-[520px] flex-col pl-1">
          <div className="flex gap-3.5">
            <div className="flex flex-col items-center">
              {/* hand-drawn ring, then a wobbly line down to the NOW dot */}
              <svg className="tl-ring h-3.5 w-3.5 flex-none" viewBox="0 0 14 14" fill="none" stroke="#8C2B42" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path pathLength={1} d="M7 1.4C10.2 1.2 12.7 3.8 12.6 7C12.5 10.2 10 12.7 6.9 12.6C3.7 12.5 1.3 10 1.4 6.8C1.5 3.8 3.7 1.6 6.6 1.4C7.6 1.3 8.6 1.5 9.4 1.9" />
              </svg>
              <div className="relative min-h-7 w-2.5 flex-1">
                <svg className="tl-line absolute inset-0 h-full w-full" viewBox="0 0 10 100" preserveAspectRatio="none" fill="none" stroke="#8C2B42" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                <path pathLength={1} d="M5 0C6.6 24 3.4 52 5 76C5.4 88 5 94 5 100" />
              </svg>
              </div>
            </div>
            <div className="pb-3.5">
              <span className="block font-mono text-[11px] leading-3.5 text-wine md:text-[12px]">{yearsOfExperience()} YEARS</span>
              <p className="mt-0.5 mb-0 text-[14px] leading-normal text-mute md:text-[15px]">{s.yearsLine}</p>
            </div>
          </div>
          <div className="flex gap-3.5">
            {/* slightly imperfect filled dot */}
            <svg className="tl-now h-3.5 w-3.5 flex-none" viewBox="0 0 14 14" fill="#8C2B42" stroke="#8C2B42" strokeWidth={0.8} strokeLinejoin="round" aria-hidden="true">
              <path d="M7.1 1.9C9.9 1.8 12.1 4.1 12 6.9C11.9 9.8 9.7 12.1 6.9 12C4.1 11.9 1.9 9.7 2 6.9C2.1 4.2 4.3 2 7.1 1.9Z" />
            </svg>
            <div>
              <span className="block font-mono text-[11px] leading-3.5 text-wine md:text-[12px]">NOW</span>
              <p className="mt-0.5 mb-0 text-[14px] font-medium leading-normal text-ox md:text-[15px]">{s.nowLine}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="pebble mx-auto w-full min-w-0 max-w-[520px] flex-[1_1_360px]">
        <div className="relative h-[420px] md:h-[520px]">
          <div
            className="absolute bottom-[50px] left-1.5 right-0 top-1.5 overflow-hidden bg-blush md:bottom-[60px] md:left-2.5 md:top-2.5"
            style={{ borderRadius: "40% 60% 62% 38% / 58% 34% 66% 42%", transform: "rotate(-4deg)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.aboutPhotoUrl || "/salil-photo.png"}
              alt="Portrait of Salil Rajkarnikar"
              className="hero-ph absolute bottom-0 left-1/2 block h-[350px] w-auto max-w-none md:h-[440px]"
              style={{ transform: "translateX(-50%) rotate(4deg)" }}
            />
          </div>
          <div
            className="tag absolute inset-x-1 bottom-1 z-[2] box-border flex h-[74px] items-center rounded-full bg-ox px-6 text-ivory shadow-[0_14px_30px_rgba(53,24,31,.22)] md:inset-x-2 md:bottom-1.5 md:h-[88px] md:pl-8 md:pr-3.5"
            style={{ transform: "rotate(-2deg)" }}
          >
            <div className="flex flex-col gap-[3px] md:gap-1">
              <span className="font-head text-[19px] font-semibold tracking-[-0.02em] md:text-[22px]">Salil Rajkarnikar</span>
              <span className="font-mono text-[11px] tracking-[.04em] text-gold-light md:text-[12px]">WEB DEVELOPER</span>
            </div>
          </div>
          <span className="chip bottom-[92px] right-0 md:bottom-28 md:right-2.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8C2B42" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>{s.location}</span>
            {/* Same hand-drawn wobbly arrow as the "Let's talk" button, static and in wine */}
            <svg width="38" height="22" viewBox="0 0 38 22" fill="none" stroke="#8C2B42" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="to" className="shrink-0">
              <path d="M2 12C6 9 9 9 13 11.5C17 14 21 13.5 25 11.5C28 10.2 31.5 10.2 35 10.5" />
              <path d="M28.5 4.5C31 6.6 33.1 8.6 35.5 10.5C33.1 12.3 31.1 14 28.7 16.5" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8C2B42" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <rect x="4" y="5" width="16" height="11" rx="1.5" />
              <path d="M2 19h20" />
              <path d="M10 8.5 8 10.5l2 2" />
              <path d="M14 8.5l2 2-2 2" />
            </svg>
            <span>International</span>
          </span>
        </div>
      </div>
    </section>
  );
}
