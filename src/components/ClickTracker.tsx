"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

const SECTIONS = ["about", "who", "fix", "services", "process", "work", "faqs", "contact"];

/**
 * Umami tracking via delegated listeners (no per-component wiring needed):
 * - elements with data-track-event send that event, label from data-track-label
 * - other buttons / .talk-btn links send "button-click"
 * - mailto links send "email-click"; external links send "outbound-click"
 * - each key section sends "section-view" the first time it scrolls into view
 * Never put personal data in labels.
 */
export function ClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const t = e.target as Element | null;
      const el = t?.closest<HTMLElement>("[data-track-event], button, [role='button'], a.talk-btn, a[href^='mailto:'], a[href^='http']");
      if (!el || !window.umami) return;
      const text = el.dataset.trackLabel || el.getAttribute("aria-label") || el.textContent?.replace(/\s+/g, " ").trim().slice(0, 80) || "unlabelled";
      const section = el.closest("section[id]")?.id;
      const extra = section ? { section } : {};
      if (el.dataset.trackEvent) return void window.umami.track(el.dataset.trackEvent, { label: text, ...extra });
      if (el instanceof HTMLAnchorElement && el.protocol === "mailto:") return void window.umami.track("email-click", { ...extra });
      if (el instanceof HTMLAnchorElement && !el.matches(".talk-btn")) {
        if (el.host && el.host !== location.host) window.umami.track("outbound-click", { label: text, host: el.host });
        return;
      }
      window.umami.track("button-click", { label: text, type: el.getAttribute("type") || el.tagName.toLowerCase(), ...extra });
    }
    document.addEventListener("click", onClick);

    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting || seen.has(en.target.id)) continue;
          seen.add(en.target.id);
          io.unobserve(en.target);
          window.umami?.track("section-view", { section: en.target.id });
        }
      },
      { threshold: 0.3 },
    );
    SECTIONS.forEach((id) => {
      const n = document.getElementById(id);
      if (n) io.observe(n);
    });

    return () => {
      document.removeEventListener("click", onClick);
      io.disconnect();
    };
  }, []);

  return null;
}
