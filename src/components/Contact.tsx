import type { SiteSettings } from "@/lib/types";
import { ContactForm } from "./ContactForm";

export function Contact({ s }: { s: SiteSettings }) {
  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 md:px-8 md:py-24">
      <div className="grid gap-12 rounded-[28px] bg-ox px-6 py-9 text-white md:p-[clamp(32px,5vw,72px)] md:[grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
        <div className="flex flex-col gap-[18px] md:gap-5">
          <span className="font-mono text-[12px] text-gold-light md:text-[14px]">{s.contactLabel}</span>
          <h2 className="m-0 font-head text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[clamp(34px,4.5vw,56px)] md:leading-[1.05] md:tracking-[-0.03em]">
            {s.contactTitle}
          </h2>
          <p className="m-0 text-[15px] leading-[1.6] text-[rgba(250,246,241,.8)] md:text-[17px] md:leading-[1.7]">{s.contactText}</p>
          <a href={`mailto:${s.email}`} className="self-start py-3 text-[15px] font-semibold text-gold-light md:text-[17px]">{s.email}</a>
        </div>
        <ContactForm email={s.email} />
      </div>
    </section>
  );
}
