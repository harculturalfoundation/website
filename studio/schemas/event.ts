import { defineField, defineType } from "sanity";

/** What's On listing. Fields mirror lib/types.ts EventItem in the website. */
export const event = defineType({
  name: "event",
  title: "Event 活动",
  type: "document",
  groups: [
    { name: "en", title: "English", default: true },
    { name: "zh", title: "中文" },
  ],
  fields: [
    defineField({ name: "title", group: "en", title: "Title 标题", type: "string", validation: (r) => r.required().max(120) }),
    defineField({ name: "slug", group: "en", title: "Web address", type: "slug", options: { source: "title", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({
      name: "category", group: "en",
      title: "Type 类型",
      type: "string",
      options: { list: ["Reading", "Talk", "Exhibition", "Workshop", "Music"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "date", group: "en", title: "Date 日期 (first day)", type: "date", validation: (r) => r.required() }),
    defineField({ name: "dateTba", group: "en", title: "Date not fixed yet 日期待定", type: "boolean", description: "Tick to show “TBA” instead of the date. Still set an approximate date above for ordering.", initialValue: false }),
    defineField({ name: "when", group: "en", title: "Time and place 时间地点", type: "string", description: "e.g. Saturday 2:00 pm · Reading room", validation: (r) => r.required() }),
    defineField({ name: "summary", group: "en", title: "Short description 简介", type: "text", rows: 3, validation: (r) => r.max(240) }),
    defineField({
      name: "image", group: "en",
      title: "Image 图片",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the image (for screen readers)", type: "string" }), defineField({ name: "altZh", title: "Describe the image in Chinese 图片说明（中文）", type: "string" })],
    }),
    defineField({ name: "externalUrl", group: "en", title: "Link elsewhere instead (optional)", type: "url", description: "e.g. https://www.harcreativeweek.com/ — the listing will open this instead of an event page" }),
    defineField({ name: "body", group: "en", title: "Details 详情", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "caption", type: "string", title: "Caption" }] }] }),
    // Chinese pages (/zh). Anything left empty shows the English text.
    defineField({ name: "titleZh", title: "Title in Chinese 标题（中文）", type: "string", group: "zh", description: "留空则中文页面显示英文。Left empty, the Chinese page shows the English.", validation: (r) => r.max(120) }),
    defineField({ name: "whenZh", title: "Time and place in Chinese 时间地点（中文）", type: "string", group: "zh" }),
    defineField({ name: "summaryZh", title: "Short description in Chinese 简介（中文）", type: "text", group: "zh", rows: 3, validation: (r) => r.max(240) }),
    defineField({ name: "bodyZh", title: "Details in Chinese 详情（中文）", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "caption", type: "string", title: "Caption" }] }], group: "zh" }),
  ],
  orderings: [{ title: "Date, newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});
