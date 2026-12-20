import type { Service, ServicePreview } from "@/lib/types";
import { Check } from "./Icon";

function Preview({ kind }: { kind: ServicePreview }) {
  switch (kind) {
    case "design":
      return (
        <div className="vz">
          <div style={{ display: "flex", gap: 7 }}>
            {["#35181F", "#A8843F", "#8C2B42", "#E9CDB4"].map((c) => (
              <span key={c} style={{ width: 28, height: 28, borderRadius: 8, background: c }} />
            ))}
          </div>
          <span style={{ fontFamily: "var(--font-head)", fontSize: 34, fontWeight: 600, color: "#35181F", lineHeight: 1 }}>Aa</span>
        </div>
      );
    case "update":
      return (
        <div className="vz">
          <div className="mini">
            <span className="cap">MENU</span>
            <div className="ml"><span>Flat white</span><span className="dt" /><span className="mo">£3.40</span></div>
            <div className="ml" style={{ background: "#FFF7E8", outline: "1.5px solid #A8843F", borderRadius: 4, padding: "2px 4px", margin: "0 -4px" }}>
              <span>Seasonal bake</span><span className="dt" /><span className="mo">£3.20</span>
            </div>
          </div>
          <span className="chip" style={{ right: 22, bottom: 12 }}><Check size={12} width={2.4} /> Saved</span>
        </div>
      );
    case "menu":
      return (
        <div className="vz">
          <div className="mini" style={{ width: 168 }}>
            <span style={{ fontFamily: "var(--font-head)", fontWeight: 600, fontSize: 11 }}>Today’s menu</span>
            <div className="ml"><span>Flat white</span><span className="dt" /><span className="mo">3.40</span></div>
            <div className="ml"><span>Oat latte</span><span className="dt" /><span className="mo">3.80</span></div>
            <div className="ml"><span>Cheese toastie</span><span className="dt" /><span className="mo">6.50</span></div>
          </div>
        </div>
      );
    case "booking":
      return (
        <div className="vz">
          <div className="mini" style={{ width: 160 }}>
            <span className="cap">BOOK A TABLE</span>
            <div className="fld">Sat · 7:00 pm</div>
            <div className="fld">4 people</div>
          </div>
          <span className="chip" style={{ right: 18, top: 14 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#8C2B42" }} /> New enquiry
          </span>
        </div>
      );
    case "fast":
      return (
        <div className="vz">
          <div className="ph"><span className="b1" /><span className="b2" /><span className="b3" /><span className="b3" style={{ width: "60%" }} /></div>
          <span className="chip" style={{ right: 34, bottom: 16 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#A8843F" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg> Ready
          </span>
        </div>
      );
    case "hosting":
      return (
        <div className="vz">
          <div className="mini" style={{ width: 170 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 600 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#A8843F", boxShadow: "0 0 0 3px rgba(168,132,63,.2)" }} />
              yourbusiness.com
            </div>
            {["Secure (HTTPS)", "Backups", "Updates"].map((t) => (
              <div className="ml" key={t}><span>{t}</span><Check size={11} width={2.4} /></div>
            ))}
          </div>
        </div>
      );
  }
}

export function Services({ title, items }: { title: string; items: Service[] }) {
  return (
    <section id="services" className="bg-ivory">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-6 pb-[52px] pt-14 md:gap-10 md:px-8 md:py-28">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">What you get</span>
          <h2 className="m-0 max-w-[760px] font-head text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">{title}</h2>
        </div>
        <div className="grid gap-3.5 md:gap-5 md:[grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          {items.map((s) => (
            <div className="sv" key={s.title}>
              <Preview kind={s.preview} />
              <div className="tx">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
