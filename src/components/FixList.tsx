import type { FixItem, Stat } from "@/lib/types";
import { Check } from "./Icon";

const pins = [
  { t: 292, l: "23%", mt: 258, ml: "42%" },
  { t: 44, l: "71%", mt: 36, ml: "76%" },
  { t: 130, l: "45%", mt: 140, ml: "45%" },
  { t: 372, l: "6%", mt: 300, ml: "4%" },
  { t: 372, l: "64%", mt: 300, ml: "78%" },
];

export function FixList({ title, intro, items, stats }: { title: string; intro: string; items: FixItem[]; stats: Stat[] }) {
  return (
    <section id="fix" className="bg-blush">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-9 px-5 py-14 md:gap-12 md:px-8 md:py-28">
        <div className="flex max-w-[1000px] flex-col gap-3.5">
          <span className="font-mono text-[12px] text-wine md:text-[14px]">The fix list</span>
          <h2 className="m-0 font-head text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]">{title}</h2>
          <p className="m-0 text-[16px] leading-[1.6] text-mute md:text-[19px]">{intro}</p>
        </div>

        <div className="flex flex-wrap items-start gap-x-14 gap-y-12">
          <div className="relative min-w-0 max-w-[660px] flex-[1_1_520px]">
            <div className="br">
              <div className="brbar"><span /><span /><span /><em>cornerhousecafe-online.co</em></div>
              <div className="brv">
                <div className="old">
                  {pins.map((p, i) => (
                    <span
                      key={i}
                      className="pin"
                      style={{ "--t": `${p.t}px`, "--l": p.l, "--mt": `${p.mt}px`, "--ml": p.ml } as React.CSSProperties}
                    >
                      {i + 1}
                    </span>
                  ))}
                  <div className="oh">
                    <b>THE CORNER HOUSE CAFE</b>
                    <div><u>Home</u> | <u>About Us</u> | <u>Menu</u> | <u>Contact</u></div>
                  </div>
                  <div className="om">*** Welcome to our website!! Best coffee in town!! ***</div>
                  <div className="oimg"><span>IMG_0042.jpg</span></div>
                  <p className="ot">
                    We are a family run cafe serving coffee, tea, cakes and light lunches. Come in and say hello!! For our menu please{" "}
                    <u style={{ color: "#1a0dab" }}>click here to download our menu (PDF, 4.2MB)</u>. Call us for more info.
                  </p>
                  <div className="of"><span>Find us on Facebook!</span><span>Visitors: 001024</span><span>Last updated: 03/2017</span></div>
                </div>
              </div>
            </div>
            <span className="ftag">A site we&rsquo;ve all visited</span>
          </div>

          <ol className="plist">
            {items.map((it, i) => (
              <li key={it.problem}>
                <span className="pinS">{i + 1}</span>
                <div className="flex flex-col gap-1">
                  <span className="pp">{it.problem}</span>
                  <span className="pf"><Check />{it.fix}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="band">
          <div className="flex flex-[0_1_260px] flex-col gap-1.5">
            <span className="mono text-[12px] text-wine">THIS PAGE, RIGHT NOW</span>
            <span className="font-head text-[22px] font-semibold leading-[1.2] text-ox md:text-[24px]">The same care goes into yours.</span>
          </div>
          <div className="stats">
            {stats.map((st) => (
              <div className="sa" key={st.label}>
                <b>{st.value}</b>
                <span className="mono">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
