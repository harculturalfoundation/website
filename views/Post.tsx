import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/content";
import { category, pick, to, type Lang } from "@/lib/i18n";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { longDate } from "@/lib/site";
import { Band, TCard } from "@/components/blocks";
import { RichText } from "@/components/RichText";

export async function postMeta(lang: Lang, slug: string): Promise<Metadata> {
  const p = await getPost(slug, lang);
  if (!p) return {};
  return pageMeta({ lang, path: `/journal/${slug}`, title: p.title, description: p.excerpt, image: p.image, article: { publishedTime: p.date, authors: p.author ? [p.author] : undefined } });
}

export async function PostView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = pick(lang);
  const p = await getPost(slug, lang);
  if (!p) notFound();
  const more = (await getPosts(lang)).filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [t("Journal", "山书心声"), "/journal"], [p.title, `/journal/${slug}`]), articleLd(lang, p)]} />
      <section className="phead">
        <div className="post">
          <p className="crumb"><Link href={to(lang, "/")}>{t("Home", "首页")}</Link> / <Link href={to(lang, "/journal")}>{t("Journal", "山书心声")}</Link></p>
          <span className="chip">{category(lang, p.category)}</span>
          <h1 style={{ marginTop: 22 }}>{p.title}</h1>
          <div className="by">
            {p.author && <span>{t("By", "文")} <b>{p.author}</b></span>}
            <span>{longDate(p.date, lang)}</span>
            {p.readMinutes ? <span>{t(`${p.readMinutes} min read`, `阅读约 ${p.readMinutes} 分钟`)}</span> : null}
          </div>
        </div>
      </section>
      <div className="wrap" style={{ padding: "0 var(--pad)" }}>
        <div className="hero-img" style={{ aspectRatio: "16/9", position: "relative" }}>
          <Image src={p.image.src} alt={p.image.alt} fill priority sizes="(max-width:1400px) 92vw, 1360px" />
        </div>
      </div>
      <section className="band">
        <div className="post prose">
          <RichText value={p.body} />
        </div>
      </section>
      {more.length > 0 && (
        <Band top={false}>
          <div className="head">
            <p className="label" style={{ margin: 0 }}>{t("More stories", "更多故事")}</p>
            <Link className="pill line" href={to(lang, "/journal")}>{t("All stories", "全部故事")}</Link>
          </div>
          <div className="more">
            {more.map((m) => (
              <TCard key={m.slug} href={to(lang, `/journal/${m.slug}`)} img={m.image} title={m.title} text={longDate(m.date, lang)} />
            ))}
          </div>
        </Band>
      )}
    </>
  );
}
