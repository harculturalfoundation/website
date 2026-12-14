import type { Metadata } from "next";
import Link from "next/link";
import { ABN, ACNC_REGISTER_URL, EMAIL } from "@/lib/site";
import { PageTitle, SubNav } from "@/components/blocks";
import { pick, to, type Lang } from "@/lib/i18n";
import { breadcrumbLd, pageMeta, share } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const governanceMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return pageMeta({
    lang,
    path: "/governance",
    title: t("Governance: ABN, Charity & DGR Status", "治理与公开信息：注册慈善机构与 DGR"),
    description: t("Registration, ABN, tax status and reporting for HAR Cultural Foundation Ltd, a charity registered with the ACNC in Australia.", "澳大利亚注册慈善机构 HAR 文化基金会（HAR Cultural Foundation Ltd）的 ABN、注册、税务资格与报告信息。"),
    image: share(lang).home,
  });
};

/** Annual reports: add { label, href, kind } entries when the documents are supplied (files go in /public/reports). */
const REPORTS: { label: string; href: string; kind: string }[] = [];

export function GovernanceView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [t("Governance", "治理与公开信息"), "/governance"])]} />
      <PageTitle
        lang={lang}
        title={t("Governance", "治理与公开信息")}
        crumb={t("About", "关于")}
        lede={t("HAR Cultural Foundation Ltd is a not-for-profit charitable organisation and does not operate for profit. All income and resources are applied solely to advancing our charitable purposes and public benefit.", "HAR 文化基金会是一家非营利慈善机构，不以营利为目的。所有收入与资源仅用于推进我们的慈善宗旨与公共利益。")}
      />
      <SubNav lang={lang} current="/governance" />
      <section className="band">
        <div className="wrap">
          <div className="col gov">
            <table>
              <tbody>
                <tr><th>{t("Legal name", "法定名称")}</th><td>HAR Cultural Foundation Ltd · HAR 文化基金会</td></tr>
                <tr><th>ABN</th><td>{ABN}</td></tr>
                <tr><th>{t("Established", "成立日期")}</th><td>{t("17 December 2025", "2025 年 12 月 17 日")}</td></tr>
                <tr><th>{t("Charity registration", "慈善注册")}</th><td>{t("Registered Charity with the Australian Charities and Not-for-profits Commission (ACNC)", "已注册为澳大利亚慈善与非营利委员会（ACNC）慈善机构")}</td></tr>
                <tr><th>{t("Tax status", "税务资格")}</th><td>{t("Endorsed as a Deductible Gift Recipient (DGR) for the operation of HAR Public Library (known as HAR Book Club). Gifts of $2 or more to the library are tax deductible.", "就营运 HAR Public Library（即山书坊 HAR Book Club）具有可抵税捐赠接收资格（DGR）。捐给该图书馆 2 澳元或以上的款项可抵扣税款。")}</td></tr>
                <tr><th>{t("Charitable purposes", "慈善宗旨")}</th><td>{t("Advancing Social or Public Welfare; Advancing Culture.", "增进社会或公共福利；推动文化发展。")} <Link className="tlink" href={to(lang, "/our-mission")}>{t("Our Mission", "我们的使命")}</Link></td></tr>
                <tr><th>{t("Address", "地址")}</th><td>2–6 Oxford Street, Box Hill VIC 3128</td></tr>
                <tr><th>{t("Contact", "联系")}</th><td><a className="tlink" href={`mailto:${EMAIL}`}>{EMAIL}</a></td></tr>
              </tbody>
            </table>
            <h2 className="h2" style={{ margin: "88px 0 16px", fontSize: 32 }}>{t("Funding acknowledgement", "资助鸣谢")}</h2>
            <p className="mute">{t("HAR Creative Week 2026 received funding support from the Department of Premier and Cabinet, Victorian Government.", "山书坊创意文化周 2026 获得维多利亚州政府总理与内阁部（Department of Premier and Cabinet）的资助。")}</p>
            <h2 className="h2" style={{ margin: "72px 0 8px", fontSize: 32 }}>{t("Reports", "报告")}</h2>
            <div className="reports">
              <a href={ACNC_REGISTER_URL} target="_blank" rel="noopener">{t("ACNC Charity Register listing", "ACNC 慈善机构登记页面")} <span>↗</span></a>
              {REPORTS.map((r) => (
                <a key={r.href} href={r.href}>{r.label} <span>{r.kind}</span></a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
