import { defineField, defineType } from "sanity";

/** Journal 山书心声 story. Fields mirror lib/types.ts Post in the website. */
export const post = defineType({
  name: "post",
  title: "Journal story 山书心声",
  type: "document",
  groups: [
    { name: "en", title: "English", default: true },
    { name: "zh", title: "中文" },
  ],
  fields: [
    defineField({ name: "title", group: "en", title: "Title 标题", type: "string", validation: (r) => r.required().max(120) }),
    defineField({ name: "slug", group: "en", title: "Web address", type: "slug", options: { source: "title", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({ name: "category", group: "en", title: "Category 栏目", type: "string", options: { list: ["Reading", "Talks", "Artists", "Exhibition", "Music", "Creative Week", "Community"] }, validation: (r) => r.required() }),
    defineField({ name: "date", group: "en", title: "Publish date 日期", type: "date", validation: (r) => r.required() }),
    defineField({ name: "author", group: "en", title: "Author 作者", type: "string", initialValue: "HAR Book Club" }),
    defineField({ name: "excerpt", group: "en", title: "Short summary 摘要", type: "text", rows: 3, validation: (r) => r.required().max(240) }),
    defineField({
      name: "image", group: "en",
      title: "Cover image 封面",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the image (for screen readers)", type: "string" }), defineField({ name: "altZh", title: "Describe the image in Chinese 图片说明（中文）", type: "string" })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "readMinutes", group: "en", title: "Reading time (minutes)", type: "number" }),
    defineField({
      name: "body", group: "en",
      title: "Story 正文",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "caption", type: "string", title: "Caption" }] },
      ],
    }),
    // Chinese pages (/zh). Anything left empty shows the English text.
    defineField({ name: "titleZh", title: "Title in Chinese 标题（中文）", type: "string", group: "zh", description: "留空则中文页面显示英文。Left empty, the Chinese page shows the English.", validation: (r) => r.max(120) }),
    defineField({ name: "excerptZh", title: "Short summary in Chinese 摘要（中文）", type: "text", group: "zh", rows: 3, validation: (r) => r.max(240) }),
    defineField({ name: "bodyZh", title: "Story in Chinese 正文（中文）", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "caption", type: "string", title: "Caption" }] }], group: "zh" }),
  ],
  orderings: [{ title: "Date, newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});
