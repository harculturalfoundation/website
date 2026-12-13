import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { cacheLife, cacheTag } from "next/cache";
import { seedEvents, seedPosts } from "./seed";
import type { Lang } from "./i18n";
import type { EventItem, Post, Img } from "./types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

/** null until the foundation's Sanity project is connected; the site then runs on lib/seed.ts */
const client: SanityClient | null = projectId
  ? createClient({ projectId, dataset, apiVersion: "2025-01-01", useCdn: true, perspective: "published" })
  : null;

const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null;

type SanityImage = { asset?: { _ref: string }; alt?: string; altZh?: string } | null | undefined;

function toImg(image: SanityImage, fallbackAlt: string, width = 1600): Img | undefined {
  if (!image?.asset || !builder) return undefined;
  return { src: builder.image(image).width(width).auto("format").quality(80).url(), alt: image.alt || fallbackAlt, altZh: image.altZh };
}

const EVENT_FIELDS = `"slug": slug.current, title, category, date, dateTba, when, summary, image, externalUrl, body, titleZh, whenZh, summaryZh, bodyZh`;
const POST_FIELDS = `"slug": slug.current, title, category, date, excerpt, image, author, readMinutes, body, titleZh, excerptZh, bodyZh`;

type RawEvent = Omit<EventItem, "image"> & { image?: SanityImage };
type RawPost = Omit<Post, "image"> & { image?: SanityImage };

const mapEvent = (e: RawEvent): EventItem => ({ ...e, image: toImg(e.image, e.title) });
const mapPost = (p: RawPost): Post => ({ ...p, image: toImg(p.image, p.title) ?? { src: "/img/hero-poster.jpg", alt: "" } });

const imgIn = (lang: Lang, img: Img): Img => (lang === "zh" && img.altZh ? { ...img, alt: img.altZh } : img);

/** Chinese pages show the Chinese fields where staff have filled them in, and English otherwise. */
function eventIn(lang: Lang, e: EventItem): EventItem {
  if (lang === "en") return e;
  return {
    ...e,
    title: e.titleZh || e.title,
    when: e.whenZh || e.when,
    summary: e.summaryZh || e.summary,
    body: e.bodyZh?.length ? e.bodyZh : e.body,
    image: e.image && imgIn(lang, e.image),
  };
}

function postIn(lang: Lang, p: Post): Post {
  if (lang === "en") return p;
  return { ...p, title: p.titleZh || p.title, excerpt: p.excerptZh || p.excerpt, body: p.bodyZh?.length ? p.bodyZh : p.body, image: imgIn(lang, p.image) };
}

export async function getEvents(lang: Lang = "en"): Promise<EventItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");
  if (!client) return seedEvents.map((e) => eventIn(lang, e));
  const rows = await client.fetch<RawEvent[]>(`*[_type == "event" && defined(slug.current)] | order(date desc){${EVENT_FIELDS}}`);
  return rows.map((r) => eventIn(lang, mapEvent(r)));
}

export async function getEvent(slug: string, lang: Lang = "en"): Promise<EventItem | undefined> {
  return (await getEvents(lang)).find((e) => e.slug === slug);
}

export async function getPosts(lang: Lang = "en"): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  if (!client) return seedPosts.map((p) => postIn(lang, p));
  const rows = await client.fetch<RawPost[]>(`*[_type == "post" && defined(slug.current)] | order(date desc){${POST_FIELDS}}`);
  return rows.map((r) => postIn(lang, mapPost(r)));
}

export async function getPost(slug: string, lang: Lang = "en"): Promise<Post | undefined> {
  return (await getPosts(lang)).find((p) => p.slug === slug);
}

export const cmsConnected = Boolean(client);

/** URL for an image inside Portable Text bodies. */
export function imageUrl(image: SanityImage, width = 1600): string | undefined {
  return toImg(image, "", width)?.src;
}
