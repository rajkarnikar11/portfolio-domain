"use client";

import { useEffect, useState } from "react";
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
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[55%] whitespace-nowrap font-head font-bold leading-none text-[#F1E2DC] tracking-[.02em] text-[19px] md:text-[46px]"
        >
          SALIL RAJKARNIKAR
        </span>
        <span className="relative whitespace-nowrap font-script leading-[1.05] text-ox text-[25px] md:text-[54px]">
          Salil Rajkarnikar
        </span>
      </span>
    </a>
  );
}

export function Header({ email, location }: { email: string; location: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b text-ox transition-[background-color,border-color] duration-300 ${open
        ? "border-transparent bg-ivory"
        : scrolled
          ? "border-[#EDE1DB]/40 bg-ivory/90 backdrop-blur-xs"
          : "border-transparent bg-ivory"
        }`}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-2.5 md:gap-4 md:px-8 md:py-[18px]">
        {/* left: nav (desktop) / menu button (mobile) */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex justify-self-start">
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
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center justify-self-start rounded-xl border border-line bg-transparent md:hidden"
        >
          {open ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#35181F" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          ) : (
            <span className="flex flex-col gap-[5px]">
              <span className="h-0.5 w-[18px] bg-ox" />
              <span className="h-0.5 w-[18px] bg-ox" />
              <span className="h-0.5 w-3 bg-ox" />
            </span>
          )}
        </button>

        <Brand />

        <span className="justify-self-end">
          <TalkButton
            className="max-md:h-10 max-md:w-auto max-md:px-3.5 max-md:text-[13px]"
            arrowClassName="max-md:hidden"
          />
        </span>
      </div>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[61px] bottom-0 z-30 overflow-y-auto bg-ivory px-6 pb-10 pt-4 md:hidden"
      >
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="mm-link" onClick={() => setOpen(false)}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {l.label}
            </a>
          ))}
        </nav>
        <TalkButton
          onClick={() => setOpen(false)}
          className="mt-8 w-full"
        />
        <p className="mt-8 mb-1 font-mono text-[13px]">
          <a href={`mailto:${email}`} className="text-wine">{email}</a>
        </p>
        <p className="m-0 font-mono text-[11px] uppercase tracking-[.04em] text-mute">
          {location} · working with international clients
        </p>
      </div>
    </header>
  );
}
