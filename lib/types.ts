import type { PortableTextBlock } from "@portabletext/react";

export const CATEGORIES = ["Reading", "Talk", "Exhibition", "Workshop", "Music"] as const;
export type Category = (typeof CATEGORIES)[number];

/** An image is either a local file under /public or a resolved CMS URL. */
export type Img = { src: string; alt: string };

export type EventItem = {
  slug: string;
  title: string;
  category: Category;
  /** ISO date, YYYY-MM-DD, of the first day */
  date: string;
  /** True when the date is not fixed yet: listings show "TBA" instead of the day and month */
  dateTba?: boolean;
  /** Free text such as "Saturday 2:00 pm · Reading room" */
  when: string;
  summary?: string;
  image?: Img;
  /** When set, the listing links out (e.g. harcreativeweek.com) instead of to a detail page */
  externalUrl?: string;
  body?: PortableTextBlock[];
};

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: Img;
  author?: string;
  readMinutes?: number;
  body?: PortableTextBlock[];
};
