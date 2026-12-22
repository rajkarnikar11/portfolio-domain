import { AboutMotion } from "@/components/AboutMotion";
import type { SiteSettings } from "@/lib/types";

/* "Hi, I'm Salil." -> greeting "Hi, I'm", name "Salil" */
function splitHeading(heading: string) {
  const words = heading.trim().split(/\s+/);
  const name = (words.pop() ?? "").replace(/[.!,]+$/, "");
  return { greeting: words.join(" "), name };
}

/* Text after a colon is picked out in wine, e.g. "...small businesses: [sites that look good...]" */
function highlightAfterColon(text: string) {
  const i = text.indexOf(": ");
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i + 2)}
      <span className="text-wine">{text.slice(i + 2)}</span>
    </>
  );
}

const SURNAME = "Rajkarnikar";

export function About({ s }: { s: SiteSettings }) {
  const { greeting, name } = splitHeading(s.aboutHeading);
  const photo = s.aboutPhotoUrl || "/salil-photo.png";
  return (
    <section id="about" className="mx-auto max-w-[1200px] px-6 pb-10 pt-14 md:px-8 md:py-28">
      <AboutMotion className="ab-wrap">
        <div className="ab-stage">
          {/* <span className="ab-ghost" aria-hidden="true">{SURNAME}</span> */}

          <div className="ab-intro">
            <span className="ab-label font-mono">What I&rsquo;m about</span>
            <h2 className="ab-h2">
              <span className="ab-hi">{greeting}</span>{" "}
              <span className="ab-name name-mask">
                {/* Full name for assistive tech; the split letters below are decorative */}
                <span className="sr-only">{name}</span>
                <span aria-hidden="true">
                  {Array.from(name).map((ch, i) => (
                    <span key={i} className="letter">{ch}</span>
                  ))}
                </span>
              </span>
            </h2>
            <p className="ab-lead">{s.aboutLead}</p>
            {s.aboutParagraphs.map((p) => (
              <p key={p} className="ab-p">{highlightAfterColon(p)}</p>
            ))}
          </div>

          <div className="ab-photo">
            {/* Surname layers: the inner .surname span is what GSAP moves, so the CSS translate on .ab-outline stays untouched */}
            <span className="ab-outline" aria-hidden="true"><span className="surname surname-solid">{SURNAME}</span></span>
            {/* .portrait wraps photo + its cutout mask so they rise together */}
            <div className="portrait">
              <img src={photo} alt={`Portrait of ${name}`} width={760} height={950} loading="lazy" />
              {/* Outline-only copy in front of the photo, masked to the cutout: letters become hollow where they cross the portrait */}
              <span className="ab-knock" aria-hidden="true" style={{ maskImage: `url(${photo})`, WebkitMaskImage: `url(${photo})` }}>
                <span className="ab-outline"><span className="surname">{SURNAME}</span></span>
              </span>
            </div>
          </div>

          <div className="ab-values">
            <h3 className="ab-h3">
              {s.aboutValuesTitle.split(/,\s*/).map((part, i, all) => (
                <span key={i} className="block">
                  {part}
                  {i < all.length - 1 ? "," : ""}
                </span>
              ))}
            </h3>
            <div className="ab-grid">
              {s.aboutValues.map((v) => (
                <div key={v.title} className="ab-card value-card">
                  <span className="ab-card-t">{v.title}</span>
                  <span className="ab-card-d">{v.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AboutMotion>
    </section>
  );
}
