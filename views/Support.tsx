import type { Metadata } from "next";
import Link from "next/link";
import { ABN } from "@/lib/site";
import { PageHero } from "@/components/blocks";
import { DonateForm } from "@/components/DonateForm";
import { alternates, pick, to, type Lang } from "@/lib/i18n";
import { Words } from "@/components/Words";

export const supportMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return {
    title: t("Support the Foundation", "支持基金会"),
    description: t("HAR Cultural Foundation Ltd is endorsed as a Deductible Gift Recipient. Donations of $2 or more are tax deductible in Australia.", "HAR 文化基金会是经认可的可抵税捐赠接收机构（DGR）。在澳大利亚，2 澳元或以上的捐款可抵扣税款。"),
    alternates: alternates(lang, "/support"),
  };
};

export function SupportView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <>
      <PageHero img={{ src: "/img/c-together.jpg", alt: t("Two friends arm in arm watching the outdoor concert", "两位朋友搭着肩观看户外音乐会") }} lang={lang} title={t("Support the Foundation", "支持基金会")} crumb={t("Get involved", "参与支持")} caption={t("HOPE outdoor concert, HAR Creative Week 2026", "HOPE 草地音乐会，山书坊创意文化周 2026")} position="50% 40%" short />
      <section className="band">
        <div className="wrap give">
          <div>
            <p className="statement acc" style={{ textAlign: "left", fontSize: "clamp(28px,3vw,44px)", margin: 0 }}><Words lang={lang}>{t("Donations of $2 or more are tax deductible in Australia.", "在澳大利亚，2 澳元或以上的捐款可抵扣税款。")}</Words></p>
            <p className="lede" style={{ marginTop: 28, color: "var(--mute)" }}>
              {t("Your gift keeps the reading room open, programs free, and artists paid. HAR Cultural Foundation Ltd is endorsed as a Deductible Gift Recipient: donations of $2 or more are tax deductible in Australia.", "您的捐款让阅览室持续开放，让活动保持免费，也让艺术家获得应有的报酬。HAR 文化基金会是经认可的可抵税捐赠接收机构（DGR）：在澳大利亚，2 澳元或以上的捐款可抵扣税款。")}
            </p>
            <p style={{ marginTop: 28, fontSize: 15, opacity: 0.85 }}>ABN {ABN} · {t("Registered with the ACNC", "ACNC 注册慈善机构")}</p>
          </div>
          <DonateForm lang={lang} />
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="statement" style={{ marginBottom: "clamp(48px,6vw,88px)" }}><Words lang={lang}>{t("Ways to give", "支持方式")}</Words></p>
          <div className="ways">
            <div><h3>{t("Donate", "捐款")}</h3><p>{t("One-off or monthly gifts to the Foundation’s charitable purposes. Tax-deductible receipts are emailed automatically.", "以单次或每月捐款支持基金会的慈善宗旨。可抵税收据将自动以电邮发送。")}</p></div>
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
