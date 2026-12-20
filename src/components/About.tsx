import type { SiteSettings } from "@/lib/types";

export function About({ s }: { s: SiteSettings }) {
  return (
    <section id="about" className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-20 gap-y-8 px-6 pb-10 pt-14 md:gap-y-14 md:px-8 md:py-28">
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
