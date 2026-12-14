import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getEvents } from "@/lib/content";
import { CW_URL } from "@/lib/site";
import { EventList } from "@/components/EventList";
import { pick, to, type Lang } from "@/lib/i18n";
import { breadcrumbLd, pageMeta, share } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const whatsOnMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return pageMeta({
    lang,
    path: "/whats-on",
    title: t("What’s On: Talks, Exhibitions & Concerts", "活动：讲座、展览与音乐会"),
    description: t("Talks, reading groups, exhibitions and gatherings from HAR Cultural Foundation in Box Hill, Melbourne, including HAR Creative Week.", "HAR 文化基金会在墨尔本 Box Hill 举办的讲座、读书小组、展览与聚会，包括山书坊创意文化周。"),
    image: share(lang).events,
  });
};

export async function WhatsOnView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const events = await getEvents(lang);
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [t("What’s On", "活动"), "/whats-on"])]} />
      <section className="ptitle">
        <div className="wrap">
          <p className="crumb"><Link href={to(lang, "/")}>{t("Home", "首页")}</Link> / {t("Programs", "项目")}</p>
          <h1>{t("What’s On", "活动")}</h1>
          <p className="lede">{t("Talks, reading groups, exhibitions and gatherings from HAR Cultural Foundation. All programs are free and open to the public unless noted.", "HAR 文化基金会举办的讲座、读书小组、展览与聚会。除特别注明外，所有活动均免费并向公众开放。")}</p>
          <div className="fcard bcopen" style={{ margin: "48px 0 8px", maxWidth: "none" }}>
            <div className="im">
              <Image src="/img/o07.jpg" alt={t("The entrance hall of HAR Book Club, with the 山書坊 sign", "山书坊入口大厅与“山書坊”招牌")} fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectPosition: "50% 60%" }} />
            </div>
            <div className="tx">
              <p className="label" style={{ color: "#6a665f", marginBottom: 14 }}>{t("Open every week", "每周开放")}</p>
              <h2>{t("HAR Book Club 山書坊", "山书坊 HAR Book Club")}</h2>
              <dl className="visitdl" style={{ marginTop: 8 }}>
                <dt>{t("Open", "开放日")}</dt><dd>{t("Tuesday, Wednesday and Thursday", "周二、周三、周四")}</dd>
                <dt>{t("Hours", "时间")}</dt><dd>{t("10:00 am – 5:00 pm", "上午 10:00 – 下午 5:00")}</dd>
                <dt>{t("Entry", "入场")}</dt><dd>{t("Free admission, open to all members of the general public", "免费入场，向所有公众开放")}</dd>
                <dt>{t("Welcome", "接待")}</dt><dd>{t("Volunteers are on hand to welcome you and help you find your way around", "现场有志工接待，带您熟悉环境")}</dd>
                <dt>{t("Where", "地点")}</dt><dd>Rejoice Hall, 2–6 Oxford Street, Box Hill</dd>
              </dl>
              <p style={{ marginTop: 28 }}><Link className="pill" href={to(lang, "/harbookclub")}>{t("About the Book Club", "了解山书坊")}</Link></p>
            </div>
          </div>
        </div>
        <EventList events={events} lang={lang} />
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="weekly">
            <Link href={to(lang, "/harbookclub")}>
              <Image src="/img/o32.jpg" alt="" fill sizes="(max-width:700px) 92vw, 50vw" />
              <div><h3>{t("Every week at HAR Book Club", "每周在山书坊")}</h3><p>{t("Tuesday to Thursday, 10:00 am – 5:00 pm. Free admission, on-site reading, and study.", "周二至周四，上午 10:00 – 下午 5:00。免费入场，可在馆内阅读与学习。")}</p></div>
            </Link>
            <a href={CW_URL} target="_blank" rel="noopener">
              <Image src="/img/h83.jpg" alt="" fill sizes="(max-width:700px) 92vw, 50vw" />
              <div><h3>{t("HAR Creative Week ↗", "山书坊创意文化周 ↗")}</h3><p>{t("Our annual festival has its own site, with the full programme, artists and speakers.", "我们的年度文化节有专属网站，可查看完整节目、艺术家与讲者介绍。")}</p></div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
