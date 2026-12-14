import type { Metadata } from "next";
import Link from "next/link";
import { ABN, DONATE_URL_ONCE } from "@/lib/site";
import { PageHero } from "@/components/blocks";
import { DonateForm } from "@/components/DonateForm";
import { EmailPrompt } from "@/components/EmailPrompt";
import { pick, to, type Lang } from "@/lib/i18n";
import { breadcrumbLd, pageMeta, share } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Words } from "@/components/Words";

export const supportMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return pageMeta({
    lang,
    path: "/support",
    title: t("Donate & Support: Tax-Deductible Gifts", "捐款与支持：可抵税捐赠"),
    description: t("Support reading and culture in Melbourne. Gifts of $2 or more to HAR Public Library, known as HAR Book Club, are tax deductible in Australia.", "支持墨尔本的阅读与文化。捐给 HAR Public Library（即山书坊 HAR Book Club）的款项，满 2 澳元即可在澳大利亚抵扣税款。"),
    image: share(lang).support,
  });
};

export function SupportView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [t("Support the Foundation", "支持基金会"), "/support"])]} />
      <PageHero img={{ src: "/img/c-together.jpg", alt: t("Two friends arm in arm watching the outdoor concert", "两位朋友搭着肩观看户外音乐会") }} lang={lang} title={t("Support the Foundation", "支持基金会")} crumb={t("Get involved", "参与支持")} caption={t("HOPE outdoor concert, HAR Creative Week 2026", "HOPE 草地音乐会，山书坊创意文化周 2026")} position="50% 40%" short />
      <section className="band">
        <div className="wrap give">
          <div>
            <p className="statement acc" style={{ textAlign: "left", fontSize: "clamp(28px,3vw,44px)", margin: 0 }}><Words lang={lang}>{t("Gifts of $2 or more to HAR Public Library are tax deductible in Australia.", "捐给 HAR Public Library 的款项，满 2 澳元即可在澳大利亚抵扣税款。")}</Words></p>
            <p className="lede" style={{ marginTop: 28, color: "var(--mute)" }}>
              {t("Your gift helps keep the library’s reading room open and free for everyone. HAR Public Library, known as HAR Book Club, is operated by HAR Cultural Foundation Ltd, which is endorsed as a Deductible Gift Recipient for the library. Gifts support the library and the activities connected with it, including HAR Creative Week.", "您的捐款帮助图书馆的阅览室持续开放，让每个人都能免费使用。HAR Public Library（即山书坊 HAR Book Club）由 HAR 文化基金会营运，基金会就该图书馆具有可抵税捐赠接收资格（DGR）。捐款用于支持图书馆，以及与图书馆相关的活动，包括山书坊创意文化周。")}
            </p>
            <p style={{ marginTop: 28, fontSize: 15, opacity: 0.85 }}>ABN {ABN} · {t("Registered with the ACNC", "ACNC 注册慈善机构")}</p>
          </div>
          {DONATE_URL_ONCE ? (
            <DonateForm lang={lang} />
          ) : (
            <EmailPrompt
              title={t("Make a donation", "捐款")}
              text={t("To make a one-off or regular donation, please email us and we will send you the details:", "如欲单次或定期捐款，请发送电邮给我们，我们会把捐款方式发给您：")}
              subject={t("Donation enquiry", "捐款咨询")}
              button={t("Email us about donating", "发送电邮")}
            />
          )}
        </div>
      </section>
      {/* Verbatim from the old site's Donate page */}
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="col prose">
            <h2 style={{ marginTop: 0 }}>{t("Make a Difference", "带来改变")}</h2>
            <p>{t("Your support helps HAR Cultural Foundation Ltd serve the public good. As a not-for-profit organisation, we rely on donations to deliver reading, cultural, and community programs that support newly arrived migrants, vulnerable individuals, and diverse communities across Melbourne.", "您的支持帮助 HAR 文化基金会服务公众利益。作为一家非营利机构，我们依靠捐款开展阅读、文化与社区项目，支持墨尔本各地的新移民、弱势人士和多元社区。")}</p>
            <p>{t("Every contribution directly strengthens social inclusion, community participation, and intercultural understanding—helping people find belonging and dignity in a new place. All donations are used exclusively to advance our charitable purposes, including community programs, education initiatives, cultural events, and partnerships that create lasting public benefit.", "每一份捐助都直接促进社会包容、社区参与和跨文化理解，帮助人们在新的地方找到归属与尊严。所有捐款仅用于推进我们的慈善宗旨，包括社区项目、教育计划、文化活动，以及带来长远公共利益的合作。")}</p>
            <p>{t("By donating, you become part of a shared commitment to building a more inclusive, connected, and compassionate multicultural society.", "您的捐款，让您与我们一同承诺，共建一个更包容、更紧密、更有关怀的多元文化社会。")}</p>
          </div>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="statement" style={{ marginBottom: "clamp(48px,6vw,88px)" }}><Words lang={lang}>{t("Ways to give", "支持方式")}</Words></p>
          <div className="ways">
            <div><h3>{t("Donate", "捐款")}</h3><p>{t("One-off or monthly gifts to HAR Public Library, known as HAR Book Club. Gifts of $2 or more are tax deductible.", "以单次或每月捐款支持 HAR Public Library（即山书坊）。2 澳元或以上的捐款可抵扣税款。")}</p></div>
            <div id="partner"><h3>{t("Fund a program", "资助项目")}</h3><p>{t("Support artist presentation, exhibition production, bilingual print materials and community events.", "支持艺术家展示、展览制作、双语印刷品与社区活动。")}</p></div>
            <div><h3>{t("Host or partner", "承办或合作")}</h3><p>{t("Host an exhibition, a lecture or a community concert, or co-present a conversation, tour or workshop.", "承办展览、讲座或社区音乐会，或共同主办对谈、导览或工作坊。")}</p></div>
            <div><h3>{t("Volunteer", "志愿服务")}</h3><p>{t("Help at the reading room, at events and during HAR Creative Week.", "在阅览室、各项活动以及山书坊创意文化周期间提供协助。")}</p></div>
          </div>
          <p className="center" style={{ marginTop: 56 }}><Link className="pill solid" href={to(lang, "/contact")}>{t("Talk to us about partnering", "与我们洽谈合作")}</Link></p>
        </div>
      </section>
    </>
  );
}
