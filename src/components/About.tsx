import type { SiteSettings } from "@/lib/types";

const blob = "M152 2C232 0 300 64 298 150C296 232 236 300 148 298C66 296 2 236 4 152C6 70 70 4 156 6Z";
const ring = "M166 8C252 5 326 80 324 170C322 256 250 326 160 323C76 320 6 252 9 164C12 80 82 11 174 13";

export function About({ s }: { s: SiteSettings }) {
  return (
    <section id="about" className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-20 gap-y-8 px-5 pb-10 pt-14 md:gap-y-14 md:px-8 md:py-28">
      <div className="abp mx-auto">
        <div className="abp-in">
          <span className="abp-fill">
            <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
              <defs>
                <filter id="abpBrush" x="-5%" y="-5%" width="110%" height="110%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" />
                  <feDisplacementMap in="SourceGraphic" scale="3" />
                </filter>
                <clipPath id="abpClip"><path d={blob} /></clipPath>
              </defs>
              <path d={blob} fill="#F3E8E3" />
              <g clipPath="url(#abpClip)" filter="url(#abpBrush)" stroke="#E3CDC3" strokeWidth="2" strokeLinecap="round">
                <path d="M130 298L298 130M156 298L298 156M182 298L298 182M208 298L298 208M234 298L298 234M110 296L296 110M12 110L110 12M4 90L90 4" />
              </g>
              <g filter="url(#abpBrush)" stroke="#35181F" strokeLinecap="round" strokeWidth="1.4">
                <path d="M148 8C226 4 294 70 292 152C290 230 230 294 150 293C72 292 8 232 10 150C12 72 74 10 162 12" opacity=".55" />
                <path d="M156 0C240 -2 304 66 302 148" opacity=".3" />
              </g>
            </svg>
          </span>
          <svg className="abp-ring" viewBox="0 0 332 332" fill="none" aria-hidden="true">
            <g filter="url(#abpBrush)" stroke="#A8843F" strokeLinecap="round">
              <path d={ring} strokeWidth="3.4" opacity=".3" strokeDasharray="40 14 8 20 60 12 6 18 30 16" />
              <path d={ring} strokeWidth="1.8" opacity=".85" strokeDasharray="16 10 5 12 26 9 3 11 12 14" />
            </g>
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.aboutPhotoUrl || "/salil-photo.png"} alt="Salil Rajkarnikar" className="abp-ph" />
          <span className="abp-tag" aria-hidden="true">SALIL RAJKARNIKAR</span>
        </div>
      </div>

      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
        <span className="font-mono text-[12px] text-wine md:text-[14px]">What I&rsquo;m about</span>
        <h2 className="m-0 font-head text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">{s.aboutHeading}</h2>
        <div className="flex max-w-[620px] flex-col gap-3.5">
          <p className="m-0 font-head text-[20px] font-medium leading-[1.4] text-ox md:text-[22px]">{s.aboutLead}</p>
          {s.aboutParagraphs.map((p) => (
            <p key={p} className="m-0 text-[16px] leading-[1.65] text-body">{p}</p>
          ))}
        </div>
        <h3 className="mb-0 mt-4 font-head text-[20px] font-semibold md:text-[22px]">{s.aboutValuesTitle}</h3>
        <div className="grid grid-cols-2 gap-3 md:[grid-template-columns:repeat(auto-fit,minmax(160px,1fr))]">
          {s.aboutValues.map((v) => (
            <div key={v.title} className="flex flex-col gap-2 rounded-2xl bg-blush p-[18px] md:p-[22px]">
              <span className="font-head text-[18px] font-semibold">{v.title}</span>
              <span className="text-[14px] leading-[1.55] text-mute">{v.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
