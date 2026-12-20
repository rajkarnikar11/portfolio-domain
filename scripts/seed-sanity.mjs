// Copies the built-in sample content into your Sanity dataset so you can edit it in the Studio.
// Usage:  npm run seed            (needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local)
//         npm run seed -- --dry   (shows what it would create, changes nothing)
import { createClient } from "@sanity/client";
import { seed } from "../src/lib/seed.ts";

const dry = process.argv.includes("--dry");
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

const withOrder = (type, key) => (items) =>
  items.map((item, i) => ({ _id: `${type}-${key(item, i)}`, _type: type, order: i + 1, published: true, ...item }));

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const { settings, problems, services, audiences, fixes, steps, faqs } = seed;
const docs = [
  { _id: "siteSettings", _type: "siteSettings", ...settings },
  ...withOrder("problem", (p) => slug(p.title))(problems),
  ...withOrder("service", (s) => slug(s.title))(services),
  ...withOrder("audience", (a) => slug(a.tabLabel))(audiences),
  ...withOrder("fixItem", (_, i) => String(i + 1))(fixes),
  ...withOrder("step", (s) => slug(s.title))(steps),
  ...withOrder("faq", (_, i) => String(i + 1))(faqs),
];

console.log(`${docs.length} documents ready for dataset "${dataset}".`);
if (dry) process.exit(0);
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local first.");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });
let tx = client.transaction();
// createIfNotExists: never overwrites content you've already edited.
for (const d of docs) tx = tx.createIfNotExists(d);
await tx.commit();
console.log("Done. Open /studio to edit the content.");
