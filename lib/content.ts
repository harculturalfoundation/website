import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { cacheLife, cacheTag } from "next/cache";
import { seedEvents, seedPosts } from "./seed";
import type { EventItem, Post, Img } from "./types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

/** null until the foundation's Sanity project is connected; the site then runs on lib/seed.ts */
const client: SanityClient | null = projectId
  ? createClient({ projectId, dataset, apiVersion: "2025-01-01", useCdn: true, perspective: "published" })
  : null;

const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null;

type SanityImage = { asset?: { _ref: string }; alt?: string } | null | undefined;

function toImg(image: SanityImage, fallbackAlt: string, width = 1600): Img | undefined {
  if (!image?.asset || !builder) return undefined;
  return { src: builder.image(image).width(width).auto("format").quality(80).url(), alt: image.alt || fallbackAlt };
}

const EVENT_FIELDS = `"slug": slug.current, title, category, date, dateTba, when, summary, image, externalUrl, body`;
const POST_FIELDS = `"slug": slug.current, title, category, date, excerpt, image, author, readMinutes, body`;

type RawEvent = Omit<EventItem, "image"> & { image?: SanityImage };
type RawPost = Omit<Post, "image"> & { image?: SanityImage };

const mapEvent = (e: RawEvent): EventItem => ({ ...e, image: toImg(e.image, e.title) });
const mapPost = (p: RawPost): Post => ({ ...p, image: toImg(p.image, p.title) ?? { src: "/img/hero-poster.jpg", alt: "" } });

export async function getEvents(): Promise<EventItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");
  if (!client) return seedEvents;
  const rows = await client.fetch<RawEvent[]>(`*[_type == "event" && defined(slug.current)] | order(date desc){${EVENT_FIELDS}}`);
  return rows.map(mapEvent);
}

export async function getEvent(slug: string): Promise<EventItem | undefined> {
  return (await getEvents()).find((e) => e.slug === slug);
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  if (!client) return seedPosts;
  const rows = await client.fetch<RawPost[]>(`*[_type == "post" && defined(slug.current)] | order(date desc){${POST_FIELDS}}`);
  return rows.map(mapPost);
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}

export const cmsConnected = Boolean(client);

/** URL for an image inside Portable Text bodies. */
export function imageUrl(image: SanityImage, width = 1600): string | undefined {
  return toImg(image, "", width)?.src;
}
