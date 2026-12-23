"use client";

import { useState } from "react";
import type { WorkItem } from "@/lib/types";

function Card({ w }: { w: WorkItem }) {
  const [live, setLive] = useState(false);
  const [mobile, setMobile] = useState(false);
  const canPreview = Boolean(w.allowPreview && w.url);
  const shot = mobile && w.mobileImageUrl ? w.mobileImageUrl : w.imageUrl;

  return (
    <article className="flex flex-col gap-4">
      <div className="work-frame">
        <div className="flex h-8 items-center gap-1.5 bg-[#EFE6E1] px-3">
          <span className="h-2 w-2 rounded-full bg-[#D8C6BE]" /><span className="h-2 w-2 rounded-full bg-[#D8C6BE]" /><span className="h-2 w-2 rounded-full bg-[#D8C6BE]" />
          <em className="ml-2 truncate rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] not-italic text-[#8A7478]">
            {w.url ? w.url.replace(/^https?:\/\//, "") : w.title}
          </em>
        </div>
        <div className={`relative mx-auto bg-white ${mobile ? "max-w-[320px]" : ""}`} style={{ aspectRatio: mobile ? "9/16" : "16/10" }}>
          {live && w.url ? (
            <iframe
              src={w.url}
              title={`Live preview of ${w.title}`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : shot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shot} alt={`${w.title} website`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
          ) : null}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[12px] text-wine">{w.businessType}</span>
          <h3 className="m-0 font-head text-[22px] font-semibold">{w.title}</h3>
          {w.summary && <p className="m-0 mt-1 text-[15px] text-mute">{w.summary}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          {canPreview && (
            <>
              <button type="button" data-track-event="work-live-toggle" data-track-label={w.title} onClick={() => setLive((v) => !v)} className="min-h-11 cursor-pointer rounded-full border border-ox bg-transparent px-4 text-[14px] font-semibold text-ox">
                {live ? "Show screenshot" : "Try it live"}
              </button>
              <button type="button" data-track-event="work-device-toggle" data-track-label={w.title} onClick={() => setMobile((v) => !v)} className="min-h-11 cursor-pointer rounded-full border border-line bg-white px-4 text-[14px] font-semibold text-ox">
                {mobile ? "Desktop" : "Phone"}
              </button>
            </>
          )}
          {w.url && (
            <a href={w.url} data-track-event="work-visit-site" data-track-label={w.title} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-[14px] font-semibold text-white no-underline">
              Visit site ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work({ items }: { items: WorkItem[] }) {
  if (!items.length) return null;
  return (
    <section id="work" className="bg-ivory">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-14 md:px-8 md:py-28">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">Recent work</span>
          <h2 className="m-0 font-head text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">Places I&rsquo;ve made websites for.</h2>
        </div>
        <div className="grid gap-10 md:[grid-template-columns:repeat(auto-fit,minmax(380px,1fr))]">
          {items.map((w) => <Card key={w.title} w={w} />)}
        </div>
      </div>
    </section>
  );
}
