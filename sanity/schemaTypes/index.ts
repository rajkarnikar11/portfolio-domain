import { defineField, defineType } from "sanity";

const order = defineField({ name: "order", title: "Order", type: "number", description: "Lower numbers appear first." });
const published = defineField({
  name: "published",
  title: "Show on site",
  type: "boolean",
  initialValue: true,
});

const icons = [
  { title: "Instagram", value: "instagram" },
  { title: "PDF / document", value: "pdf" },
  { title: "Hourglass", value: "hourglass" },
  { title: "Search", value: "search" },
  { title: "Coffee cup", value: "cup" },
  { title: "Glass", value: "glass" },
  { title: "Shopping bag", value: "bag" },
  { title: "Palette", value: "palette" },
];

const listBy = (title: string, subtitle: string) => ({
  select: { title, subtitle },
});

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "email", type: "string", validation: (r) => r.required().email() }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "heroTitle", title: "Hero title (first line)", type: "string" }),
    defineField({ name: "heroTitleAccent", title: "Hero title (accent line)", type: "string" }),
    defineField({ name: "heroText", type: "text", rows: 3 }),
    defineField({ name: "yearsLine", title: "Hero timeline: '6 years' line", type: "string" }),
    defineField({ name: "nowLine", title: "Hero timeline: 'Now' line", type: "string" }),
    defineField({ name: "familiarTitle", title: "'Sound familiar' title", type: "string", description: "Use | for a line break." }),
    defineField({ name: "familiarClosing", type: "string" }),
    defineField({ name: "servicesTitle", type: "string" }),
    defineField({ name: "audienceTitle", type: "string" }),
    defineField({ name: "audienceIntro", type: "text", rows: 2 }),
    defineField({ name: "fixTitle", type: "string" }),
    defineField({ name: "fixIntro", type: "string" }),
    defineField({
      name: "stats",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "value", type: "string" },
            { name: "label", type: "string" },
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        },
      ],
    }),
    defineField({ name: "stepsTitle", type: "string" }),
    defineField({ name: "aboutHeading", type: "string" }),
    defineField({ name: "aboutLead", type: "text", rows: 2 }),
    defineField({ name: "aboutParagraphs", type: "array", of: [{ type: "text", rows: 3 }] }),
    defineField({ name: "aboutValuesTitle", type: "string" }),
    defineField({
      name: "aboutValues",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "text", type: "string" },
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        },
      ],
    }),
    defineField({ name: "aboutPhoto", type: "image", options: { hotspot: true }, description: "Leave empty to use the built-in photo." }),
    defineField({ name: "contactLabel", type: "string" }),
    defineField({ name: "contactTitle", type: "string" }),
    defineField({ name: "contactText", type: "text", rows: 2 }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const problem = defineType({
  name: "problem",
  title: "Sound familiar: card",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "text", type: "text", rows: 2 }),
    defineField({ name: "icon", type: "string", options: { list: icons }, initialValue: "instagram" }),
    order,
    published,
  ],
  orderings: [{ title: "Order", name: "o", by: [{ field: "order", direction: "asc" }] }],
  preview: listBy("title", "text"),
});

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "text", type: "text", rows: 2 }),
    defineField({
      name: "preview",
      title: "Mini illustration",
      type: "string",
      options: {
        list: [
          { title: "Colour swatches", value: "design" },
          { title: "Menu with 'Saved' chip", value: "update" },
          { title: "Menu list", value: "menu" },
          { title: "Booking form", value: "booking" },
          { title: "Phone", value: "fast" },
          { title: "Hosting checklist", value: "hosting" },
        ],
      },
      initialValue: "design",
    }),
    order,
    published,
  ],
  orderings: [{ title: "Order", name: "o", by: [{ field: "order", direction: "asc" }] }],
  preview: listBy("title", "text"),
});

export const audience = defineType({
  name: "audience",
  title: "Who it's for: business type",
  type: "document",
  fields: [
    defineField({ name: "tabLabel", type: "string", validation: (r) => r.required() }),
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "icon", type: "string", options: { list: icons }, initialValue: "cup" }),
    defineField({ name: "bullets", type: "array", of: [{ type: "string" }], validation: (r) => r.max(4) }),
    defineField({
      name: "mockup",
      title: "Phone mock-up",
      type: "string",
      options: {
        list: [
          { title: "Café", value: "cafe" },
          { title: "Bar", value: "bar" },
          { title: "Shop", value: "shop" },
          { title: "Studio", value: "studio" },
        ],
      },
      initialValue: "cafe",
    }),
    order,
    published,
  ],
  orderings: [{ title: "Order", name: "o", by: [{ field: "order", direction: "asc" }] }],
  preview: listBy("tabLabel", "heading"),
});

export const fixItem = defineType({
  name: "fixItem",
  title: "Fix list item",
  type: "document",
  fields: [
    defineField({ name: "problem", type: "string", validation: (r) => r.required() }),
    defineField({ name: "fix", type: "string", validation: (r) => r.required() }),
    order,
    published,
  ],
  orderings: [{ title: "Order", name: "o", by: [{ field: "order", direction: "asc" }] }],
  preview: listBy("problem", "fix"),
});

export const step = defineType({
  name: "step",
  title: "Step",
  type: "document",
  fields: [
    defineField({ name: "kicker", type: "string", description: "Example: STEP 01 · START" }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "text", type: "text", rows: 2 }),
    order,
    published,
  ],
  orderings: [{ title: "Order", name: "o", by: [{ field: "order", direction: "asc" }] }],
  preview: listBy("title", "kicker"),
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "chip", title: "Short label (button)", type: "string", description: "Short version of the question for the chip." }),
    defineField({ name: "answer", type: "text", rows: 4, validation: (r) => r.required() }),
    order,
    published,
  ],
  orderings: [{ title: "Order", name: "o", by: [{ field: "order", direction: "asc" }] }],
  preview: listBy("question", "answer"),
});

export const work = defineType({
  name: "work",
  title: "Recent work",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "businessType", type: "string", description: "Example: Café, Bar, Studio" }),
    defineField({ name: "summary", title: "One line", type: "string" }),
    defineField({
      name: "screenshot",
      title: "Desktop screenshot",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({
      name: "mobileScreenshot",
      title: "Phone screenshot (optional)",
      type: "image",
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({ name: "url", title: "Live site link", type: "url", validation: (r) => r.uri({ scheme: ["https"] }) }),
    defineField({
      name: "allowPreview",
      title: "Allow live preview on my site",
      type: "boolean",
      description: "Only works if the client's site allows being shown in a frame. Otherwise visitors see the screenshot and link.",
      initialValue: false,
    }),
    order,
    published,
  ],
  orderings: [{ title: "Order", name: "o", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "businessType", media: "screenshot" } },
});

export const schemaTypes = [siteSettings, problem, service, audience, fixItem, step, faq, work];
