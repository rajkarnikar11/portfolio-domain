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
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Site settings")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.divider(),
            S.documentTypeListItem("work").title("Recent work"),
            S.documentTypeListItem("faq").title("FAQ"),
            S.documentTypeListItem("service").title("Services"),
            S.documentTypeListItem("step").title("Steps"),
            S.documentTypeListItem("audience").title("Who it's for"),
            S.documentTypeListItem("problem").title("Sound familiar"),
            S.documentTypeListItem("fixItem").title("Fix list"),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
