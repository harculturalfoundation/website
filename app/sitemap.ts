import type { MetadataRoute } from "next";
import { getEvents, getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = ["", "/about-us", "/our-mission", "/our-vision", "/harbookclub", "/whats-on", "/journal", "/support", "/governance", "/contact"];
  const [events, posts] = await Promise.all([getEvents(), getPosts()]);
  return [
    ...fixed.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...events.filter((e) => !e.externalUrl).map((e) => ({ url: `${SITE_URL}/whats-on/${e.slug}` })),
    ...posts.map((p) => ({ url: `${SITE_URL}/journal/${p.slug}`, lastModified: p.date })),
  ];
}
