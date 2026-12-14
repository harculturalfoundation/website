import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/content";
import { category, pick, to, type Lang } from "@/lib/i18n";
import { breadcrumbLd, pageMeta, share } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { longDate } from "@/lib/site";
import { Band, PageHero, PageTitle, SupportCard } from "@/components/blocks";
import { RichText } from "@/components/RichText";

export async function eventMeta(lang: Lang, slug: string): Promise<Metadata> {
  const e = await getEvent(slug, lang);
  if (!e) return {};
  return pageMeta({ lang, path: `/whats-on/${slug}`, title: e.title, description: e.summary || e.when, image: e.image ?? share(lang).events });
}

export async function EventView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = pick(lang);
  const e = await getEvent(slug, lang);
  if (!e) notFound();
  const crumb = <><Link href={to(lang, "/whats-on")}>{t("What’s On", "活动")}</Link> / {category(lang, e.category)}</>;
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [t("What’s On", "活动"), "/whats-on"], [e.title, `/whats-on/${slug}`])]} />
      {e.image ? <PageHero lang={lang} img={e.image} title={e.title} crumb={crumb} short /> : <PageTitle lang={lang} title={e.title} crumb={crumb} />}
      <Band>
        <div className="col">
          <div className="infobox" style={{ marginTop: 0 }}>
            <div><h3>{t("Date", "日期")}</h3><p>{e.dateTba ? t("To be announced", "待公布") : longDate(e.date, lang)}</p></div>
            <div><h3>{t("When & where", "时间与地点")}</h3><p>{e.when}</p></div>
          </div>
          {e.summary && <p className="lede" style={{ marginTop: 40 }}>{e.summary}</p>}
          <div className="prose" style={{ marginTop: 32 }}><RichText value={e.body} /></div>
          {e.externalUrl && (
            <p style={{ marginTop: 32 }}><a className="pill ext" href={e.externalUrl} target="_blank" rel="noopener">{t("Full details", "查看详情")}</a></p>
          )}
          <p style={{ marginTop: 24 }}><Link className="tlink" href={to(lang, "/whats-on")}>{t("All events", "全部活动")}</Link></p>
        </div>
      </Band>
      <Band top={false}><SupportCard lang={lang} /></Band>
    </>
  );
}
