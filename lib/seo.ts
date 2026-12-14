import type { Metadata } from "next";
import { alternates, pick, to, type Lang } from "./i18n";
import { ABN, EMAIL, MAPS, SITE_URL } from "./site";
import type { Img } from "./types";

const ORG = `${SITE_URL}/#organization`;
const LIBRARY = `${SITE_URL}/#library`;
const url = (lang: Lang, path: string) => SITE_URL + to(lang, path).replace(/^\/$/, "");
const brand = (lang: Lang) => pick(lang)("HAR Cultural Foundation", "HAR 文化基金会");

/** Photographs cropped to 1200 × 630 for link previews (public/og). */
export const share = (lang: Lang) => {
  const t = pick(lang);
  return {
    home: { src: "/og/home.jpg", alt: t("Audience gathered on the lawn for the HOPE concert, HAR Creative Week 2026", "观众在草地上欣赏 HOPE 音乐会，山书坊创意文化周 2026") },
    mission: { src: "/og/mission.jpg", alt: t("A guqin player performing to an audience", "古琴演奏者面向观众演出") },
    vision: { src: "/og/vision.jpg", alt: t("Two participants sketching a design among leaves and found objects", "两位参与者在枝叶与日常物件间勾画设计") },
    bookclub: { src: "/og/bookclub.jpg", alt: t("Rows of bookshelves in the HAR Book Club reading room", "山书坊阅览室里的一排排书架") },
    events: { src: "/og/events.jpg", alt: t("Two musicians performing on the outdoor stage", "两位音乐人在户外舞台上演出") },
    support: { src: "/og/support.jpg", alt: t("Two friends arm in arm watching the outdoor concert", "两位朋友搭着肩观看户外音乐会") },
  } satisfies Record<string, Img>;
};

type PageMeta = {
  lang: Lang;
  /** Language-free path, e.g. "/support" */
  path: string;
  /** Without the foundation's name, which is added after it. Aim for 40 characters or fewer. */
  title: string;
  /** Use the title exactly as given */
  full?: boolean;
  /** Aim for 160 characters or fewer (80 in Chinese) */
  description?: string;
  image?: Img;
  article?: { publishedTime: string; authors?: string[] };
};

/** Title, description, canonical, translations and link preview for one page. */
export function pageMeta({ lang, path, title, full, description, image, article }: PageMeta): Metadata {
  const t = pick(lang);
  const whole = full ? title : `${title}${t(" | ", "｜")}${brand(lang)}`;
  const img = image ?? share(lang).home;
  const size = img.src.startsWith("/og/") ? { width: 1200, height: 630 } : {};
  const og = {
    title: whole,
    description,
    url: to(lang, path),
    siteName: brand(lang),
    locale: t("en_AU", "zh_CN"),
    alternateLocale: t("zh_CN", "en_AU"),
    images: [{ url: img.src, alt: img.alt, ...size }],
  };
  return {
    title: { absolute: whole },
    description,
    alternates: alternates(lang, path),
    openGraph: article ? { type: "article", ...og, ...article } : { type: "website", ...og },
    twitter: { card: "summary_large_image" },
  };
}

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Rejoice Hall, 2-6 Oxford Street",
  addressLocality: "Box Hill",
  addressRegion: "VIC",
  postalCode: "3128",
  addressCountry: "AU",
};

/** Who runs the site: shown to search engines on the home and About pages. */
export const organizationLd = () => ({
  "@type": "NGO",
  "@id": ORG,
  name: "HAR Cultural Foundation",
  legalName: "HAR Cultural Foundation Ltd",
  alternateName: ["HAR Foundation", "HAR 文化基金会"],
  url: SITE_URL,
  logo: `${SITE_URL}/img/logo-512.png`,
  image: `${SITE_URL}/og/home.jpg`,
  description: "An Australian registered charity advancing public welfare and strengthening communities through reading, culture and education.",
  foundingDate: "2025-12-17",
  email: EMAIL,
  taxID: `ABN ${ABN}`,
  address: ADDRESS,
  areaServed: { "@type": "City", name: "Melbourne" },
});

export const websiteLd = () => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "HAR Cultural Foundation",
  alternateName: ["HAR Foundation", "HAR 文化基金会"],
  url: `${SITE_URL}/`,
  inLanguage: ["en-AU", "zh-Hans"],
  publisher: { "@id": ORG },
});

/** The reading room as a place people can visit. Keep in step with the hours on the Contact page. */
export const libraryLd = () => ({
  "@type": "Library",
  "@id": LIBRARY,
  name: "HAR Book Club",
  alternateName: ["HAR Public Library", "山书坊"],
  url: `${SITE_URL}/harbookclub`,
  image: `${SITE_URL}/og/bookclub.jpg`,
  email: EMAIL,
  address: ADDRESS,
  hasMap: MAPS,
  isAccessibleForFree: true,
  publicAccess: true,
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "17:00" },
  parentOrganization: { "@type": "NGO", "@id": ORG, name: "HAR Cultural Foundation", url: SITE_URL },
});

/** Home / … / this page, as search results show it. Trail entries are [name, language-free path]. */
export const breadcrumbLd = (lang: Lang, ...trail: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[pick(lang)("Home", "首页"), "/"] as [string, string], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: url(lang, path),
  })),
});

export const articleLd = (lang: Lang, p: { slug: string; title: string; excerpt: string; date: string; author?: string; image: Img }) => ({
  "@type": "Article",
  headline: p.title,
  description: p.excerpt,
  datePublished: p.date,
  image: new URL(p.image.src, SITE_URL).href,
  author: p.author ? { "@type": "Person", name: p.author } : { "@type": "Organization", "@id": ORG, name: "HAR Cultural Foundation" },
  publisher: { "@type": "Organization", "@id": ORG, name: "HAR Cultural Foundation", logo: `${SITE_URL}/img/logo-512.png` },
  inLanguage: pick(lang)("en-AU", "zh-Hans"),
  mainEntityOfPage: url(lang, `/journal/${p.slug}`),
});
