export type Lang = "en" | "zh";

/** Picks the text for the page's language: t("English", "中文"). */
export const pick = (lang: Lang) => <T,>(en: T, zh: T): T => (lang === "zh" ? zh : en);

/** Internal link in the page's language: English lives at /…, Chinese at /zh/… */
export const to = (lang: Lang, href: string) => (lang === "zh" ? `/zh${href === "/" ? "" : href}` : href);

/** Splits a browser path into its language and the language-free path. */
export function splitPath(path: string): { lang: Lang; path: string } {
  if (path === "/zh" || path.startsWith("/zh/")) return { lang: "zh", path: path.slice(3) || "/" };
  return { lang: "en", path };
}

/** canonical + hreflang links for a page available in both languages. */
export const alternates = (lang: Lang, href: string) => ({
  canonical: to(lang, href),
  languages: { en: href, "zh-Hans": to("zh", href), "x-default": href },
});

/** Event types and journal categories as stored in the CMS → Chinese labels. */
const CATEGORY_ZH: Record<string, string> = {
  Reading: "阅读",
  Talk: "讲座",
  Talks: "讲座",
  Exhibition: "展览",
  Workshop: "工作坊",
  Music: "音乐",
  Artists: "艺术家",
  "Creative Week": "创意文化周",
  Community: "社区",
};
export const category = (lang: Lang, c: string) => (lang === "zh" ? CATEGORY_ZH[c] || c : c);
