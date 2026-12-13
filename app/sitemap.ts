import type { MetadataRoute } from "next";
import { getEvents, getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = ["", "/about-us", "/our-mission", "/our-vision", "/harbookclub", "/whats-on", "/journal", "/support", "/governance", "/contact"];
  const [events, posts] = await Promise.all([getEvents(), getPosts()]);
  // Every page is listed once per language, each naming the other as its translation
  const both = (path: string, lastModified?: string) => {
    const languages = { en: `${SITE_URL}${path}`, "zh-Hans": `${SITE_URL}/zh${path}` };
    return Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } }));
  };
  return [
    ...fixed.flatMap((p) => both(p)),
    ...events.filter((e) => !e.externalUrl).flatMap((e) => both(`/whats-on/${e.slug}`)),
    ...posts.flatMap((p) => both(`/journal/${p.slug}`, p.date)),
  ];
}
