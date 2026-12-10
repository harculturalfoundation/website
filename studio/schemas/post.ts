import { defineField, defineType } from "sanity";

/** Journal 山书心声 story. Fields mirror lib/types.ts Post in the website. */
export const post = defineType({
  name: "post",
  title: "Journal story 山书心声",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title 标题", type: "string", validation: (r) => r.required().max(120) }),
    defineField({ name: "slug", title: "Web address", type: "slug", options: { source: "title", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({ name: "category", title: "Category 栏目", type: "string", options: { list: ["Reading", "Talks", "Artists", "Exhibition", "Music", "Creative Week", "Community"] }, validation: (r) => r.required() }),
    defineField({ name: "date", title: "Publish date 日期", type: "date", validation: (r) => r.required() }),
    defineField({ name: "author", title: "Author 作者", type: "string", initialValue: "HAR Book Club" }),
    defineField({ name: "excerpt", title: "Short summary 摘要", type: "text", rows: 3, validation: (r) => r.required().max(240) }),
    defineField({
      name: "image",
      title: "Cover image 封面",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the image (for screen readers)", type: "string" })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "readMinutes", title: "Reading time (minutes)", type: "number" }),
    defineField({
      name: "body",
      title: "Story 正文",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "caption", type: "string", title: "Caption" }] },
      ],
    }),
  ],
  orderings: [{ title: "Date, newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});
