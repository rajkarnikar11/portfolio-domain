"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TalkButton } from "./TalkButton";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#faqs", label: "FAQ" },
];

function Brand() {
  return (
    <a href="#top" aria-label="Salil Rajkarnikar, back to top" className="no-underline" style={{ textDecoration: "none" }}>
      <span className="relative inline-flex items-center justify-center pt-1.5 pb-1">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[55%] whitespace-nowrap font-head font-bold leading-none text-[#F1E2DC] tracking-[.02em] text-[16px] min-[400px]:text-[19px] md:text-[34px] lg:text-[40px] xl:text-[46px]"
        >
          SALIL RAJKARNIKAR
        </span>
        <span className="relative whitespace-nowrap font-script leading-[1.05] text-ox text-[21px] min-[400px]:text-[25px] md:text-[40px] lg:text-[46px] xl:text-[54px]">
          Salil Rajkarnikar
        </span>
      </span>
    </a>
  );
}

export function Header({ email, location }: { email: string; location: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [origin, setOrigin] = useState({ x: 42, y: 32 });
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // lock html only: it propagates to the viewport. Locking body too would make it a
    // scroll container and the sticky header would scroll away with the page.
    const root = document.documentElement;
    root.style.overflow = open ? "hidden" : "";
    root.style.overscrollBehavior = open ? "none" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      root.style.overscrollBehavior = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    // transform-origin is relative to the panel, so measure the button centre from the
    // panel's untransformed corner (offsetLeft/Top ignore the scale transform).
    const r = btnRef.current?.getBoundingClientRect();
    const p = panelRef.current;
    if (r && p) setOrigin({ x: r.left + r.width / 2 - p.offsetLeft, y: r.top + r.height / 2 - p.offsetTop });
    setOpen((v) => !v);
  };

  return (
    <>
      <header
        className="site-header bg-ivory/90 backdrop-blur-sm sticky top-0 z-40 text-ox"
        data-scrolled={scrolled && !open ? "" : undefined}
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-2 px-5 py-2.5 min-[400px]:px-6 md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-8 md:py-[18px]">
          {/* left: nav (desktop) / menu button (mobile + tablet) */}
          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex justify-self-start">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="px-3.5 py-3 font-nav text-[12px] font-semibold uppercase tracking-[.16em] no-underline hover:text-wine">
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            ref={btnRef}
            onClick={toggle}
            className="inline-flex h-11 w-11 items-center justify-center justify-self-start rounded-xl border border-line bg-transparent lg:hidden"
          >
            <span className="hb" data-open={open ? "" : undefined} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <span className="justify-self-center">
            <Brand />
          </span>

          <span className="justify-self-end">
            <TalkButton
              className="max-md:h-10 max-md:w-auto max-md:px-3 max-md:text-[12px] min-[400px]:max-md:px-3.5 min-[400px]:max-md:text-[13px]"
              arrowClassName="max-md:hidden"
            />
          </span>
        </div>
      </header>

      {/* mobile menu: sibling of <header>, because the header's backdrop-filter would
        trap a fixed child inside its own box and stacking context */}
      <div
        id="mobile-menu"
        ref={panelRef}
        data-open={open ? "" : undefined}
        inert={!open}
        style={{ "--mx": `${origin.x}px`, "--my": `${origin.y}px` } as CSSProperties}
        className="mm-panel fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-ivory px-6 pb-10 pt-[80px] md:px-8 md:pt-[104px] lg:hidden"
      >
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="mm-link mm-item" style={{ "--i": i } as CSSProperties} onClick={() => setOpen(false)}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mm-item" style={{ "--i": links.length } as CSSProperties}>
          <TalkButton onClick={() => setOpen(false)} className="mt-8 w-full" />
          {/* <p className="mt-8 mb-1 font-mono text-[13px]">
            <a href={`mailto:${email}`} className="text-wine">{email}</a>
          </p> */}
          {/* <p className="m-0 font-mono text-[11px] uppercase tracking-[.04em] text-mute">
          {location} · working with international clients
        </p> */}
        </div>
      </div>
    </>
  );
}
