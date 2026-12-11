import { defineField, defineType } from "sanity";

/** What's On listing. Fields mirror lib/types.ts EventItem in the website. */
export const event = defineType({
  name: "event",
  title: "Event 活动",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title 标题", type: "string", validation: (r) => r.required().max(120) }),
    defineField({ name: "slug", title: "Web address", type: "slug", options: { source: "title", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Type 类型",
      type: "string",
      options: { list: ["Reading", "Talk", "Exhibition", "Workshop", "Music"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "date", title: "Date 日期 (first day)", type: "date", validation: (r) => r.required() }),
    defineField({ name: "dateTba", title: "Date not fixed yet 日期待定", type: "boolean", description: "Tick to show “TBA” instead of the date. Still set an approximate date above for ordering.", initialValue: false }),
    defineField({ name: "when", title: "Time and place 时间地点", type: "string", description: "e.g. Saturday 2:00 pm · Reading room", validation: (r) => r.required() }),
    defineField({ name: "summary", title: "Short description 简介", type: "text", rows: 3, validation: (r) => r.max(240) }),
    defineField({
      name: "image",
      title: "Image 图片",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the image (for screen readers)", type: "string" })],
    }),
    defineField({ name: "externalUrl", title: "Link elsewhere instead (optional)", type: "url", description: "e.g. https://www.harcreativeweek.com/ — the listing will open this instead of an event page" }),
    defineField({ name: "body", title: "Details 详情", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "caption", type: "string", title: "Caption" }] }] }),
  ],
  orderings: [{ title: "Date, newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});
