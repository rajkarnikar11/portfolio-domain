import { client } from "./sanity";
import { seed } from "./seed";
import type { SiteContent, SiteSettings } from "./types";

const img = (field: string) => `${field}.asset->url`;

const query = /* groq */ `{
  "settings": *[_type == "siteSettings"][0]{
    ...,
    "aboutPhotoUrl": ${img("aboutPhoto")}
  },
  "problems": *[_type == "problem" && published != false] | order(order asc){title, text, icon},
  "services": *[_type == "service" && published != false] | order(order asc){title, text, preview},
  "audiences": *[_type == "audience" && published != false] | order(order asc){tabLabel, heading, icon, bullets, mockup},
  "fixes": *[_type == "fixItem" && published != false] | order(order asc){problem, fix},
  "steps": *[_type == "step" && published != false] | order(order asc){kicker, title, text},
  "faqs": *[_type == "faq" && published != false] | order(order asc){chip, question, answer},
  "work": *[_type == "work" && published != false] | order(order asc){
    title, businessType, summary, url, allowPreview,
    "imageUrl": ${img("screenshot")},
    "mobileImageUrl": ${img("mobileScreenshot")}
  }
}`;

type Raw = Partial<{
  settings: Partial<SiteSettings> | null;
  problems: SiteContent["problems"];
  services: SiteContent["services"];
  audiences: SiteContent["audiences"];
  fixes: SiteContent["fixes"];
  steps: SiteContent["steps"];
  faqs: SiteContent["faqs"];
  work: SiteContent["work"];
}>;

const pick = <T,>(cms: T[] | undefined, fallback: T[]) =>
  cms && cms.length ? cms : fallback;

function clean<T extends object>(o: T | null | undefined): Partial<T> {
  if (!o) return {};
  return Object.fromEntries(
    Object.entries(o).filter(([, v]) => v !== null && v !== undefined && v !== ""),
  ) as Partial<T>;
}

export async function getContent(): Promise<SiteContent> {
  if (!client) return seed;
  try {
    const raw = await client.fetch<Raw>(query, {}, { next: { revalidate: 60, tags: ["site"] } });
    return {
      settings: { ...seed.settings, ...clean(raw.settings) },
      problems: pick(raw.problems, seed.problems),
      services: pick(raw.services, seed.services),
      audiences: pick(raw.audiences, seed.audiences),
      fixes: pick(raw.fixes, seed.fixes),
      steps: pick(raw.steps, seed.steps),
      faqs: pick(raw.faqs, seed.faqs),
      work: raw.work ?? [],
    };
  } catch (err) {
    console.error("Sanity fetch failed, using built-in content:", err);
    return seed;
  }
}
