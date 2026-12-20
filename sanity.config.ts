import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missing-project-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "default",
  title: "Salil Rajkarnikar",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        // Only these sections are read by the site (see src/lib/content.ts).
        // The other schema types stay registered so they're ready to re-enable.
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("service").title("Services"),
            S.documentTypeListItem("faq").title("FAQ"),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
  document: {
    newDocumentOptions: (prev) =>
      prev.filter((t) => t.templateId === "service" || t.templateId === "faq"),
  },
});
