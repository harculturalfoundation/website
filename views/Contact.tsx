import type { Metadata } from "next";
import { EMAIL, formsReady, MAPS } from "@/lib/site";
import { PageHero } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";
import { EmailPrompt } from "@/components/EmailPrompt";
import { pick, type Lang } from "@/lib/i18n";
import { breadcrumbLd, libraryLd, pageMeta, share } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const contactMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return pageMeta({
    lang,
    path: "/contact",
    title: t("Visit & Contact: Box Hill, Melbourne", "到访与联系：墨尔本 Box Hill"),
    description: t("Visit HAR Book Club at Rejoice Hall, 2-6 Oxford Street, Box Hill, near Box Hill Station. Open Tuesday to Thursday, 10 am – 5 pm. Free admission.", "山书坊位于 Rejoice Hall, 2-6 Oxford Street, Box Hill，邻近 Box Hill 火车站。周二至周四上午 10:00 – 下午 5:00 开放，免费入场。"),
    image: share(lang).bookclub,
  });
};

export function ContactView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [t("Visit & contact", "到访与联系"), "/contact"]), libraryLd()]} />
      <PageHero img={{ src: "/img/o22.jpg", alt: t("Rows of bookshelves in the HAR Book Club reading room", "山书坊阅览室里的一排排书架") }} lang={lang} title={t("Visit & contact", "到访与联系")} crumb={t("Visit", "到访")} caption={t("The HAR Book Club reading room", "山书坊阅览室")} position="50% 45%" short />
      <section className="band">
        <div className="wrap cgrid">
          <div>
            <p className="hrs">{t("Open Hours", "开放时间")}<br /><span style={{ color: "var(--acc)" }}>{t("Tuesday to Thursday,", "周二至周四")}<br />{t("10:00 am – 5:00 pm", "上午 10:00 – 下午 5:00")}</span></p>
            <p>{t("Open to all members of the general public.", "向所有公众开放。")}</p>
            <p>{t("Free admission, on-site reading, and study.", "免费入场，可在馆内阅读与学习。")}</p>
            <dl className="visitdl">
              <dt>{t("Address", "地址")}</dt><dd>Rejoice Hall, 2–6 Oxford Street, Box Hill VIC 3128</dd>
              <dt>{t("By train", "火车")}</dt><dd>{t("Five minutes’ walk from Box Hill Station, straight down Oxford Street.", "从 Box Hill 火车站沿 Oxford Street 直行，步行五分钟即到。")}</dd>
              <dt>{t("By car", "自驾")}</dt><dd>{t("No on-site parking; street parking is limited.", "现场不设停车位，路边车位有限。")}</dd>
              <dt>{t("Email", "电邮")}</dt><dd><a className="tlink" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
            </dl>
            <p style={{ marginTop: 28 }}><a className="pill solid ext" href={MAPS} target="_blank" rel="noopener">{t("Open in Google Maps", "在 Google 地图中打开")}</a></p>
          </div>
          {formsReady() ? (
            <ContactForm lang={lang} />
          ) : (
            <EmailPrompt
              title={t("Contact Us", "联系我们")}
              text={t("Feel free to contact us with any questions. Please email us at:", "如有任何问题，欢迎与我们联系。请发送电邮至：")}
              subject={t("Enquiry from the website", "网站咨询")}
              button={t("Email us", "发送电邮")}
            />
          )}
        </div>
      </section>
    </>
  );
}
