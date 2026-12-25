"use client";

import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";

const website = [
  {
    text: "Up to 5 sections or pages",
    sub: "Home, menu, about, gallery and contact",
  },
  { text: "Custom design for your brand" },
  { text: "Looks great on every phone" },
  { text: "Contact form and social links" },
  { text: "Edit your own text, photos and menu\nany time" },
  { text: "2 rounds of design revisions" },
  { text: "First year’s standard domain included", sub: ".co.uk or .com" },
];

const care = [
  { text: "Hosting and SSL certificate" },
  { text: "Security updates" },
  { text: "Uptime monitoring" },
  { text: "Help by email", sub: "Reply within 2 working days" },
];

const addons = [
  { name: "Online booking", price: "£149", note: "+ £5 a month" },
  { name: "Online payments", price: "£99", note: "+ £5 a month" },
  { name: "Daily backups, kept 7 days", price: "+ £5", note: "a month" },
  {
    name: "Google Analytics",
    aside: "(or analytics of your choice)",
    price: "£29",
    note: "one-off setup",
  },
  { name: "Extra section or page", price: "£30", note: "each" },
  { name: "Something custom", price: "Quoted", note: "for you" },
];

function Tick() {
  return (
    <svg
      className="mt-[7px] h-3 w-3 flex-none text-wine"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 6.4 4.8 9 10 3.2" />
    </svg>
  );
}

function Item({ text, sub }: { text: string; sub?: string }) {
  return (
    <li className="flex gap-2.5">
      <Tick />
      <span className="text-[15.5px] leading-[1.35] text-ox">
        {text.split("\n").map((l, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {l}
          </span>
        ))}
        {sub && (
          <span className="block text-[12.5px] leading-[1.3] text-wine/70">
            {sub}
          </span>
        )}
      </span>
    </li>
  );
}

export function PricingSheet() {
  const card = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [fit, setFit] = useState<{
    scale: number;
    w: number;
    h: number;
  } | null>(null);

  // Scale the whole card to fit the viewport (no scrolling). The PNG is taken from the unscaled card.
  useEffect(() => {
    const measure = () => {
      const el = card.current;
      if (!el) return;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const pad = 24;
      const scale = Math.min(
        (window.innerWidth - pad) / w,
        (window.innerHeight - pad) / h,
        1.25,
      );
      setFit({ scale, w: w * scale, h: h * scale });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const download = async () => {
    const el = card.current;
    if (!el || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await document.fonts?.ready;
      // First pass warms up fonts and images so the real capture lays out with the final fonts.
      await toPng(el, { pixelRatio: 1, backgroundColor: "#faf6f1" }).catch(
        () => undefined,
      );
      const url = await toPng(el, {
        pixelRatio: 2,
        backgroundColor: "#faf6f1",
        cacheBust: true,
      });
      const a = document.createElement("a");
      a.href = url;
      a.download = "salil-rajkarnikar-pricing.png";
      a.click();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden bg-blush">
      {failed && (
        <p className="fixed left-1/2 top-3 m-0 -translate-x-1/2 text-[13px] text-wine">
          Couldn’t create the image. Please try again.
        </p>
      )}

      <div
        className="relative flex-none"
        style={fit ? { width: fit.w, height: fit.h } : { visibility: "hidden" }}
      >
        <button
          type="button"
          onClick={download}
          disabled={busy}
          aria-label="Download as PNG"
          title="Download as PNG"
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ivory/80 text-ox/50 transition hover:bg-ivory hover:text-wine disabled:opacity-50"
        >
          {busy ? (
            <span
              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
              aria-hidden="true"
            />
          ) : (
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
            </svg>
          )}
        </button>
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ transform: `scale(${fit?.scale ?? 1})` }}
        >
          <div
            ref={card}
            className="mx-auto w-[800px] flex-none whitespace-nowrap bg-ivory px-14 pb-10 pt-9 text-ox"
          >
            <header className="border-b border-line pb-4 text-center">
              <div className="relative mx-auto w-fit px-4 pb-2">
                <span
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-head text-[44px] font-bold uppercase leading-none tracking-[0.01em] text-blush"
                  aria-hidden="true"
                >
                  Salil Rajkarnikar
                </span>
                <span className="relative block whitespace-nowrap font-script text-[46px] leading-[1.15] text-ox">
                  Salil Rajkarnikar
                </span>
              </div>
              <span className="mt-5 block font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-wine">
                Web developer
              </span>
            </header>

            <h1 className="m-0 border-b border-line py-6 font-head text-[35px] font-bold leading-[1.15] tracking-[-0.02em]">
              A website that fits your business
              <br />
              <span className="text-wine">and your budget.</span>
            </h1>

            <div className="grid grid-cols-2 pt-5">
              <section className="border-r border-line pb-6 pr-8">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-wine">
                  Your website, from
                </span>
                <p className="m-0 mt-2 flex items-baseline gap-3">
                  <span className="font-head text-[68px] font-bold leading-none tracking-[-0.03em]">
                    £299
                  </span>
                  <span className="text-[16px] text-wine/80">one-off</span>
                </p>
                <ul className="m-0 mt-5 flex list-none flex-col gap-[10px] p-0">
                  {website.map((w) => (
                    <Item key={w.text} {...w} />
                  ))}
                </ul>
              </section>

              <section className="pb-6 pl-8">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-wine">
                  Care plan
                </span>
                <p className="m-0 mt-2 flex items-baseline gap-3">
                  <span className="font-head text-[68px] font-bold leading-none tracking-[-0.03em]">
                    £29
                  </span>
                  <span className="text-[16px] text-wine/80">per month</span>
                </p>
                <p className="m-0 mt-3 text-[13.5px] leading-[1.4] text-mute">
                  Every website comes with the care plan, which
                  <br />
                  keeps it online and looked after.
                </p>
                <div className="mt-4 border-y border-line">
                  <div className="flex items-baseline justify-between border-b border-line py-2">
                    <span className="text-[15.5px]">
                      Pay quarterly{" "}
                      <span className="ml-1 text-[12.5px] text-wine/70">
                        every 3 months
                      </span>
                    </span>
                    <span className="font-head text-[21px] font-bold">£87</span>
                  </div>
                  <div className="flex items-baseline justify-between py-2">
                    <span className="text-[15.5px]">
                      Pay yearly{" "}
                      <span className="ml-1 text-[12.5px] font-semibold text-wine">
                        2 months free
                      </span>
                    </span>
                    <span className="font-head text-[21px] font-bold text-wine">
                      £290
                    </span>
                  </div>
                </div>
                <ul className="m-0 mt-4 flex list-none flex-col gap-[10px] p-0">
                  {care.map((c) => (
                    <Item key={c.text} {...c} />
                  ))}
                </ul>
              </section>
            </div>

            <section className="mt-1 rounded-[22px] bg-blush px-5 pb-4 pt-4">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-wine">
                Optional add-ons
              </span>
              <ul className="m-0 mt-1 list-none p-0">
                {addons.map((a, i) => (
                  <li
                    key={a.name}
                    className={`flex items-baseline justify-between py-[7px] ${i < addons.length - 1 ? "border-b border-line" : ""}`}
                  >
                    <span className="font-head text-[16px] font-medium">
                      {a.name}
                      {a.aside && (
                        <span className="ml-1.5 font-sans text-[12.5px] font-normal text-wine/70">
                          {a.aside}
                        </span>
                      )}
                    </span>
                    <span>
                      <span className="font-head text-[19px] font-bold">
                        {a.price}
                      </span>
                      <span className="ml-1.5 text-[12.5px] text-wine/70">
                        {a.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="m-0 mt-2.5 text-[12.5px] text-wine/80">
                The £5 a month joins your care plan: £15 quarterly or £50 yearly
                for each.
              </p>
            </section>

            <footer className="mt-4">
              <p className="m-0 text-[12.5px] text-wine/80">
                From year 2, your domain renews once a year, charged at cost on
                its renewal date.
              </p>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-mono text-[14px] font-semibold text-wine">
                  salilrajkarnikar.com.np
                </span>
                <span className="text-[14.5px] text-ox">
                  salilrajkarnikar@gmail.com
                </span>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
