"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import { TalkButton } from "./TalkButton";

const field =
  "min-h-12 box-border rounded-[10px] border border-[rgba(250,246,241,.3)] bg-[rgba(250,246,241,.06)] px-3.5 text-white [font:inherit] placeholder:text-[rgba(250,246,241,.45)]";

function track(event: string, data?: Record<string, unknown>) {
  window.umami?.track(event, data);
}

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const started = useRef(false);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      track("contact-submitted", { type: String(data.type || "") });
      form.reset();
      setStatus("sent");
    } catch (err) {
      track("contact-failed", { reason: err instanceof Error ? err.message.slice(0, 80) : "unknown" });
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col justify-center gap-3 rounded-2xl border border-[rgba(250,246,241,.2)] bg-[rgba(250,246,241,.06)] p-8">
        <span className="font-head text-[26px] font-semibold">Thank you, message received.</span>
        <p className="m-0 text-[16px] leading-[1.6] text-[rgba(250,246,241,.8)]">I&rsquo;ll reply to the email address you gave me as soon as I can.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={() => {
        if (started.current) return;
        started.current = true;
        track("contact-started");
      }} className="flex flex-col gap-3.5" aria-label="Enquiry form" noValidate={false}>
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />}
      <label className="flex flex-col gap-1.5 text-[14px]">
        Your name
        <input name="name" type="text" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px]">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px]">
        Business name
        <input name="business" type="text" maxLength={160} autoComplete="organization" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px]">
        Type of business
        <select name="type" className={`${field} bg-[#4A2A31] [&>option]:bg-[#4A2A31] [&>option]:text-white`} defaultValue="Café or coffee shop">
          <option>Café or coffee shop</option>
          <option>Bar or restaurant</option>
          <option>Shop</option>
          <option>Salon or studio</option>
          <option>Services</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-[14px]">
        What do you need?
        <textarea name="message" required rows={3} maxLength={4000} className={`${field} resize-y py-3`} />
      </label>

      {/* honeypot: real visitors never see or fill this */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Leave this empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {siteKey && <div className="cf-turnstile" data-sitekey={siteKey} data-theme="dark" />}

      <p className="m-0 text-[12px] leading-[1.5] text-[rgba(250,246,241,.6)]">
        I&rsquo;ll only use your details to reply to your enquiry. Or email me directly at{" "}
        <a href={`mailto:${email}`} className="underline">{email}</a>.
      </p>

      {status === "error" && (
        <p role="alert" className="m-0 text-[14px] text-[#F2B8C2]">{error}</p>
      )}

      <TalkButton submit disabled={status === "sending"} className="self-start max-md:w-full max-md:self-stretch">
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </TalkButton>
    </form>
  );
}
