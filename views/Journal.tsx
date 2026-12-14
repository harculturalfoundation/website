import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/content";
import { longDate } from "@/lib/site";
import { Band, Fill, PageTitle, Story } from "@/components/blocks";
import { category, pick, to, type Lang } from "@/lib/i18n";
import { breadcrumbLd, pageMeta, share } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

/** Kept out of search results until the first story is published, so visitors do not land on an empty page. */
export async function journalMeta(lang: Lang): Promise<Metadata> {
  const empty = (await getPosts(lang)).length === 0;
  const t = pick(lang);
  const meta = pageMeta({
    lang,
    path: "/journal",
    title: t("Journal: Reading Notes & Artist Stories", "山书心声：阅读笔记与艺术家故事"),
    description: t("Reading notes, artist conversations and stories from the programs of HAR Cultural Foundation in Melbourne.", "来自 HAR 文化基金会各项目的阅读笔记、艺术家对谈与故事，记录墨尔本的阅读与文化生活。"),
    image: share(lang).home,
  });
  return empty ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export async function JournalView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const posts = await getPosts(lang);
  const [feat, ...rest] = posts;
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [t("Journal", "山书心声"), "/journal"])]} />
      <PageTitle lang={lang} title={t("Journal", "山书心声")} crumb={t("Programs", "项目")} lede={t("山书心声. Reading notes, artist conversations and stories from the programs of HAR Cultural Foundation.", "来自 HAR 文化基金会各项目的阅读笔记、艺术家对谈与故事。")} />
      <Band top={false}>
        {!feat && (
          <p className="empty center" style={{ padding: "24px 0 48px" }}>
            {t("The first stories are on their way. In the meantime, visit the", "首批故事即将上线。在此之前，欢迎先来了解")} <Link className="tlink" href={to(lang, "/harbookclub")}>{t("HAR Book Club", "山书坊")}</Link>{t(".", "。")}
          </p>
        )}
        {feat && (
          <Link className="feat" href={to(lang, `/journal/${feat.slug}`)}>
            <Fill img={feat.image} priority sizes="(max-width:1400px) 92vw, 1360px" />
            <span className="chip">{category(lang, feat.category)}</span>
            <div>
              <h2>{feat.title}</h2>
              <p>{feat.excerpt} {longDate(feat.date, lang)}{feat.readMinutes ? t(` · ${feat.readMinutes} min read`, ` · 阅读约 ${feat.readMinutes} 分钟`) : ""}</p>
            </div>
          </Link>
        )}
        {rest.length > 0 && (
          <div className="jw">
            {rest.map((p) => (
              <Story key={p.slug} href={to(lang, `/journal/${p.slug}`)} img={p.image} chip={category(lang, p.category)} title={`— ${p.title}`} small={longDate(p.date, lang)} />
            ))}
          </div>
        )}
      </Band>
    </>
  );
}
