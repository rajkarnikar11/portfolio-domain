import { client } from "./sanity";
import { seed } from "./seed";
import type { SiteContent } from "./types";

/**
 * Only Services and FAQ come from Sanity for now; every other section uses
 * the static content in ./seed. To make another section dynamic, add it to
 * this query, merge it in getContent below, and list it in sanity.config.ts.
 */
const query = /* groq */ `{
  "services": *[_type == "service" && published != false] | order(order asc){title, text, preview},
  "faqs": *[_type == "faq" && published != false] | order(order asc){chip, question, answer}
}`;

type Raw = Partial<Pick<SiteContent, "services" | "faqs">>;

const pick = <T,>(cms: T[] | undefined, fallback: T[]) =>
  cms && cms.length ? cms : fallback;

export async function getContent(): Promise<SiteContent> {
  if (!client) return seed;
  try {
    const raw = await client.fetch<Raw>(query, {}, { next: { revalidate: 60, tags: ["site"] } });
    return {
      ...seed,
      services: pick(raw.services, seed.services),
      faqs: pick(raw.faqs, seed.faqs),
    };
  } catch (err) {
    console.error("Sanity fetch failed, using built-in content:", err);
    return seed;
  }
}
