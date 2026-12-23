"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

/**
 * Sends an Umami "button-click" event for every <button>, [role=button] and
 * pill-style link (.talk-btn) click, using one delegated listener.
 * Add data-umami-label to an element to override the label.
 */
export function ClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>("button, [role='button'], a.talk-btn");
      if (!el || !window.umami) return;
      const label =
        el.dataset.umamiLabel ||
        el.getAttribute("aria-label") ||
        el.textContent?.replace(/\s+/g, " ").trim().slice(0, 80) ||
        "unlabelled";
      const section = el.closest("section[id]")?.id;
      window.umami.track("button-click", {
        label,
        type: el.getAttribute("type") || el.tagName.toLowerCase(),
        ...(section ? { section } : {}),
      });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
