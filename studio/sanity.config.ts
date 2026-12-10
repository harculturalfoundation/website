import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { event } from "./schemas/event";
import { post } from "./schemas/post";

export default defineConfig({
  name: "har",
  title: "HAR Cultural Foundation",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "replace-me",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content 内容")
          .items([
            S.documentTypeListItem("event").title("What’s On 活动"),
            S.documentTypeListItem("post").title("Journal 山书心声"),
          ]),
    }),
  ],
  schema: { types: [event, post] },
});
