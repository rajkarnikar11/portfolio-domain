"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { AudienceTab, Mockup } from "@/lib/types";
import { Check, Icon } from "./Icon";

const mono = { fontFamily: "var(--font-mono)" } as const;
const head = { fontFamily: "var(--font-head)" } as const;

function Row({ a, b, last }: { a: string; b: string; last?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "9px 0", borderBottom: last ? undefined : "1px solid #EFE3DD", fontSize: 12 }}>
      <span style={{ color: "#35181F", fontWeight: 500 }}>{a}</span>
      <span style={{ ...mono, fontSize: 11, color: "#8C2B42" }}>{b}</span>
    </div>
  );
}

function Top({ name, kicker, headline }: { name: string; kicker: string; headline: string }) {
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "30px 16px 10px", background: "#FAF6F1" }}>
        <span style={{ ...head, fontWeight: 700, fontSize: 13, color: "#35181F" }}>{name}</span>
        <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ width: 16, height: 2, background: "#35181F" }} />
          <span style={{ width: 16, height: 2, background: "#35181F" }} />
        </span>
      </div>
      <div style={{ background: "#35181F", color: "#FAF6F1", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="mono" style={{ fontSize: 9, color: "#C9A45C" }}>{kicker}</span>
        <span style={{ ...head, fontWeight: 600, fontSize: 21, lineHeight: 1.1 }}>{headline}</span>
      </div>
    </>
  );
}

const bodyStyle = { padding: "14px 16px", display: "flex", flexDirection: "column", gap: 2, background: "#fff", flex: 1 } as const;
const label = (t: string) => <span className="mono" style={{ fontSize: 9, color: "#8A7478" }}>{t}</span>;
const pill = (t: string) => (
  <span style={{ alignSelf: "flex-start", marginTop: 10, padding: "8px 14px", borderRadius: 999, background: "#A8843F", color: "#FFF", fontSize: 11, fontWeight: 600 }}>{t}</span>
);

function Screen({ kind }: { kind: Mockup }) {
  if (kind === "cafe")
    return (
      <>
        <Top name="The Corner House" kicker="TODAY'S SPECIAL · PEAR & GINGER LOAF" headline="Proper coffee, unhurried mornings." />
        <div style={bodyStyle}>
          {label("MENU")}
          <Row a="Flat white" b="£3.40" />
          <Row a="Oat latte" b="£3.80" />
          <Row a="Seasonal bake" b="£3.20" />
          <Row a="Cheese toastie" b="£6.50" last />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginTop: 6 }}>
            {["#E8D7CC", "#D9C2B0", "#CBB4A0"].map((c) => (
              <span key={c} style={{ height: 46, borderRadius: 8, background: c }} />
            ))}
          </div>
        </div>
      </>
    );
  if (kind === "bar")
    return (
      <>
        <Top name="The Copper Fox" kicker="THIS WEEK" headline="Quiz night, Thursday from 8pm." />
        <div style={bodyStyle}>
          {label("WHAT'S ON")}
          <Row a="Live jazz" b="FRI 9PM" />
          <Row a="Guest DJ" b="SAT 10PM" />
          <Row a="Sunday roast" b="SUN 12–4" last />
          {pill("Book a table")}
        </div>
      </>
    );
  if (kind === "shop")
    return (
      <>
        <Top name="Wren & Co." kicker="NEW IN THIS WEEK" headline="Handmade things for slow living." />
        <div style={bodyStyle}>
          {label("IN STORE NOW")}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[["Stoneware mug", "#E8D7CC"], ["Linen tote", "#D9C2B0"], ["Beeswax candle", "#CBB4A0"], ["Oak board", "#E2CFC3"]].map(([n, c]) => (
              <div key={n} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ height: 62, borderRadius: 8, background: c }} />
                <span style={{ fontSize: 11, fontWeight: 500, color: "#35181F" }}>{n}</span>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  return (
    <>
      <Top name="Fold Studio" kicker="HAIR · COLOUR · CARE" headline="Good hair, no fuss." />
      <div style={bodyStyle}>
        {label("SERVICES")}
        <Row a="Cut & finish" b="£45" />
        <Row a="Colour" b="FROM £70" />
        <Row a="Blow-dry" b="£28" last />
        {pill("Enquire to book")}
      </div>
    </>
  );
}

function Phone({ kind, w = 260, h = 530 }: { kind: Mockup; w?: number; h?: number }) {
  return (
    <div className="phone" style={{ width: w, height: h, transform: "rotate(4deg)" }}>
      <div className="notch" />
      <div className="scr"><Screen kind={kind} /></div>
    </div>
  );
}

function Num({ n, small }: { n: number; small?: boolean }) {
  return (
    <span style={{ ...mono, flex: "none", fontSize: small ? 12 : 13, fontWeight: 600, color: "#35181F", display: "inline-flex", alignItems: "center", gap: 8, paddingTop: small ? 3 : 2 }}>
      <span style={{ width: small ? 16 : 20, height: 2, background: "#35181F" }} />
      {String(n).padStart(2, "0")}
    </span>
  );
}

function Bullets({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: small ? 12 : 16 }}>
      {items.map((b, i) => (
        <li key={b} style={{ display: "flex", gap: small ? 12 : 14, alignItems: "flex-start", fontSize: small ? 16 : 17, lineHeight: 1.5, color: "#4A3A3E" }}>
          <Num n={i + 1} small={small} />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

const chipPos = [
  // delays start as the slide settles
  { top: 90, right: 300, animationDelay: "0.45s" },
  { top: 250, left: 340, animationDelay: "0.57s" },
  { bottom: 80, right: 300, animationDelay: "0.69s" },
] as const;

export function Audience({ title, intro, tabs, email }: { title: string; intro: string; tabs: AudienceTab[]; email?: string }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const accRefs = useRef<(HTMLDetailsElement | null)[]>([]);

  // Hero chips link to #who-<mockup>: select that tab and scroll to it.
  useEffect(() => {
    const select = (hash: string) => {
      const m = /^#who-(\w+)$/.exec(hash);
      if (!m) return false;
      const i = tabs.findIndex((t) => t.mockup === m[1]);
      if (i < 0) return false;
      setActive(i);
      const acc = accRefs.current[i];
      if (acc) acc.open = true;
      requestAnimationFrame(() => {
        const mobile = !window.matchMedia("(min-width: 1024px)").matches;
        const target = mobile && acc ? acc : document.getElementById("who");
        target?.scrollIntoView({ block: "start" });
      });
      return true;
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#who-"]');
      if (!a || !select(a.getAttribute("href")!)) return;
      e.preventDefault();
      history.replaceState(null, "", "#who");
    };

    if (select(location.hash)) history.replaceState(null, "", "#who");
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [tabs]);

  return (
    <section id="who" className="bg-blush">
      <div className="mx-auto max-w-[1200px] px-0 pb-14 pt-14 md:px-8 md:py-20 lg:py-28">
        <div className="flex flex-col gap-3 px-6 md:gap-3.5 md:px-0">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">Who it&rsquo;s for</span>
          <h2 className="m-0 font-head text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">{title}</h2>
          <p className="m-0 max-w-[560px] text-[16px] leading-[1.6] text-mute md:text-[18px]">{intro}</p>
        </div>

        {/* desktop tabs */}
        <div className="hidden lg:block">
          <div role="tablist" aria-label="Types of business" className="mt-10 flex gap-9 border-b-[1.5px] border-line">
            {tabs.map((t, i) => (
              <button
                key={t.tabLabel}
                role="tab"
                data-track-event="audience-tab"
                data-track-label={t.tabLabel}
                id={`${uid}-t${i}`}
                aria-selected={active === i}
                aria-controls={`${uid}-p${i}`}
                className="tab-c"
                onClick={() => setActive(i)}
              >
                {t.tabLabel}
              </button>
            ))}
          </div>
          <div className="car">
          <div className="track" style={{ "--i": active } as CSSProperties}>
          {tabs.map((t, i) => (
            <div
              key={t.tabLabel}
              role="tabpanel"
              id={`${uid}-p${i}`}
              aria-labelledby={`${uid}-t${i}`}
              aria-hidden={active !== i}
              inert={active !== i}
              className={`pan ${active === i ? "on" : ""}`}
              style={{ gap: 72, alignItems: "center", paddingTop: 40 }}
            >
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28 }}>
                <span style={{ display: "inline-flex", width: 64, height: 64, borderRadius: 18, background: "#35181F", color: "#C9A45C", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={t.icon} size={30} />
                </span>
                <span style={{ ...head, fontSize: 30, fontWeight: 600, lineHeight: 1.15, color: "#35181F", maxWidth: 420 }}>{t.heading}</span>
                <Bullets items={t.bullets} />
              </div>
              <div style={{ flex: "none", position: "relative", width: 460, height: 560 }}>
                <div style={{ position: "absolute", inset: "40px 0 40px 60px", borderRadius: 36, background: "#FAF6F1" }} />
                {t.bullets.slice(0, 3).map((b, k) => (
                  <span key={b} className="fchip" style={chipPos[k]}>
                    <Check size={14} width={1.8} />
                    {b}
                  </span>
                ))}
                <div style={{ position: "absolute", left: 110, top: 0 }}>
                  <Phone kind={t.mockup} />
                </div>
              </div>
            </div>
          ))}
          </div>
          </div>
          <div style={{ marginTop: 32 }}>
            <p style={{ margin: 0, fontSize: 17, color: "#35181F" }}>
              Not on the list? If you&rsquo;re independent and proud of it,{" "}
              <a href="#contact" style={{ color: "#8C2B42", fontWeight: 600, textDecoration: "none", position: "relative", display: "inline-block", paddingBottom: 1 }}>
                let&rsquo;s talk
                <svg viewBox="0 0 100 8" preserveAspectRatio="none" fill="none" stroke="#8C2B42" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", left: 0, bottom: -4, width: "100%", height: 7 }}>
                  <path vectorEffect="non-scaling-stroke" d="M2 5.5C32 1.5 66 7 98 3" />
                </svg>
              </a>
              <svg width="1.7em" height="1em" viewBox="0 0 38 22" fill="none" stroke="#8C2B42" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "inline-block", verticalAlign: "-0.1em", marginLeft: 6 }}>
                <path d="M2 12C6 9 9 9 13 11.5C17 14 21 13.5 25 11.5C28 10.2 31.5 10.2 35 10.5" />
                <path d="M28.5 4.5C31 6.6 33.1 8.6 35.5 10.5C33.1 12.3 31.1 14 28.7 16.5" />
              </svg>
            </p>
          </div>
        </div>

        {/* mobile accordion */}
        <div className="mt-[22px] px-6 md:mt-8 md:px-0 lg:hidden">
          {tabs.map((t, i) => (
            <details key={t.tabLabel} ref={(el) => { accRefs.current[i] = el; }} className="acc" name={`${uid}-acc`} open={i === 0}>
              <summary>
                <span className="ai"><Icon name={t.icon} size={20} /></span>
                <span style={{ flex: 1 }}>{t.tabLabel}</span>
                <span className="pm" />
              </summary>
              <div className="accb">
                <span style={{ ...head, fontSize: 20, fontWeight: 600 }}>{t.heading}</span>
                <Bullets items={t.bullets} small />
                <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 0" }}>
                  <div style={{ width: 230, height: 470 }}>
                    <Phone kind={t.mockup} w={230} h={470} />
                  </div>
                </div>
              </div>
            </details>
          ))}
          <p className="mb-0 mt-6 text-[16px] text-ox">
            Not on the list? If you&rsquo;re independent and proud of it,{" "}
            <a href="#contact" className="relative inline-block pb-px font-semibold text-wine no-underline">
              let&rsquo;s talk
              <svg className="absolute -bottom-1 left-0 h-[7px] w-full" viewBox="0 0 100 8" preserveAspectRatio="none" fill="none" stroke="#8C2B42" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path vectorEffect="non-scaling-stroke" d="M2 5.5C32 1.5 66 7 98 3" />
              </svg>
            </a>
            <svg width="1.7em" height="1em" viewBox="0 0 38 22" fill="none" stroke="#8C2B42" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ml-1.5 inline-block align-[-0.1em]">
              <path d="M2 12C6 9 9 9 13 11.5C17 14 21 13.5 25 11.5C28 10.2 31.5 10.2 35 10.5" />
              <path d="M28.5 4.5C31 6.6 33.1 8.6 35.5 10.5C33.1 12.3 31.1 14 28.7 16.5" />
            </svg>
          </p>
        </div>
      </div>
    </section>
  );
}
