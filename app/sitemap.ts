import type { MetadataRoute } from "next";
import { getEvents, getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = ["", "/about-us", "/our-mission", "/our-vision", "/harbookclub", "/whats-on", "/support", "/governance", "/contact"];
  const [events, posts] = await Promise.all([getEvents(), getPosts()]);
  // Every page is listed once per language, each naming the other as its translation
  const both = (path: string, lastModified?: string) => {
    const en = `${SITE_URL}${path}`;
    const zh = `${SITE_URL}/zh${path}`;
    return [en, zh].map((url) => ({ url, lastModified, alternates: { languages: { en, "zh-Hans": zh, "x-default": en } } }));
  };
  return [
    ...fixed.flatMap((p) => both(p)),
    // The Journal is listed once it has a story to show
    ...(posts.length ? both("/journal") : []),
    ...events.filter((e) => !e.externalUrl).flatMap((e) => both(`/whats-on/${e.slug}`)),
    ...posts.flatMap((p) => both(`/journal/${p.slug}`, p.date)),
  ];
}
