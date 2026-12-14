import Image from "next/image";
import Link from "next/link";
import { Logo } from "./Logo";
import { ABN, ACNC_REGISTER_URL, ACNC_TICK, CW_URL, EMAIL, formsReady } from "@/lib/site";
import { Newsletter } from "./Newsletter";
import { pick, to, type Lang } from "@/lib/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <>
      <section className="band ack">
        <div className="wrap">
          <h2>{t("Acknowledgement of Country", "向土地的传统主人致敬")}</h2>
          <p>
            {t(
              "We acknowledge the Wurundjeri Woi-wurrung people of the Kulin Nation as the Traditional Owners of the land on which we gather, and pay our respects to their Elders past and present.",
              "我们谨此承认，库林民族（Kulin Nation）的乌伦杰里人（Wurundjeri Woi-wurrung）是我们相聚之地的传统主人，并向他们过去与现在的长者致以敬意。",
            )}
          </p>
        </div>
      </section>
      <footer className="band foot">
        <div className="wrap">
          <div className="lg">
            <Logo />
            <p style={{ margin: "22px 0 0", maxWidth: "26em", color: "#b7b2a9" }}>
              {t(
                "Through reading, culture, and community, we help people find belonging—and help communities grow stronger together.",
                "通过阅读、文化与社区，我们帮助人们找到归属，也帮助社区共同成长、更加坚韧。",
              )}
            </p>
          </div>
          <nav aria-label={t("About", "关于")}>
            <h4>{t("About HAR", "关于 HAR")}</h4>
            <Link href={to(lang, "/about-us")}>{t("About Us", "关于我们")}</Link>
            <Link href={to(lang, "/our-mission")}>{t("Our Mission", "我们的使命")}</Link>
            <Link href={to(lang, "/our-vision")}>{t("Vision & Values", "愿景与价值观")}</Link>
            <hr />
            <Link href={to(lang, "/governance")}>{t("Governance", "治理与公开信息")}</Link>
          </nav>
          <nav aria-label={t("Programs", "项目")}>
            <h4>{t("Programs", "项目")}</h4>
            <Link href={to(lang, "/harbookclub")}>{t("HAR Book Club", "山书坊")}</Link>
            <Link href={to(lang, "/whats-on")}>{t("What’s On", "活动")}</Link>
            <Link href={to(lang, "/journal")}>{t("Journal", "山书心声")}</Link>
            <hr />
            <a href={CW_URL}>{t("HAR Creative Week ↗", "山书坊创意文化周 ↗")}</a>
          </nav>
          <nav aria-label={t("Visit", "到访")}>
            <h4>{t("Visit", "到访")}</h4>
            <p style={{ margin: "0 0 10px" }}>
              {t("Tuesday to Thursday", "周二至周四")}
              <br />
              {t("10:00 am – 5:00 pm", "上午 10:00 – 下午 5:00")}
              <br />
              {t("Free admission", "免费入场")}
            </p>
            <p style={{ margin: "0 0 10px" }}>
              Rejoice Hall, 2–6 Oxford Street
              <br />
              Box Hill VIC 3128
            </p>
            <hr />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <Link href={to(lang, "/support")}>{t("Donate", "捐款")}</Link>
            <Link href={to(lang, "/support#partner")}>{t("Partner with us", "与我们合作")}</Link>
          </nav>
        </div>
        <div className="wrap row2">
          <div>
            <h4>{t("Get the latest from HAR", "获取 HAR 最新消息")}</h4>
            {formsReady() ? (
              <Newsletter lang={lang} />
            ) : (
              <p style={{ margin: 0, maxWidth: "24em" }}>
                {t("To receive our news, please email", "如欲接收最新消息，请发送电邮至")}{" "}
                <a className="tlink" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t("Newsletter sign-up", "订阅最新消息"))}`}>{EMAIL}</a>
              </p>
            )}
          </div>
          <div className="charity">
            <h4>{t("Registered charity", "注册慈善机构")}</h4>
            <div className="tick">
              <a href={ACNC_REGISTER_URL} target="_blank" rel="noopener" aria-label={t("View our listing on the ACNC Charity Register", "在 ACNC 慈善机构登记册上查看我们的资料")}>
                <Image src={ACNC_TICK} alt={t("ACNC Registered Charity", "ACNC 注册慈善机构标志")} width={192} height={192} />
              </a>
              <span>
                Registered Charity with the Australian Charities and Not-for-profits Commission (ACNC)
                <br />
                已注册为澳大利亚慈善与非营利委员会（ACNC）慈善机构
                <br />
                {t("Deductible Gift Recipient: HAR Public Library (known as HAR Book Club)", "可抵税捐赠接收资格（DGR）：HAR Public Library（即山书坊 HAR Book Club）")}
                <br />
                ABN {ABN}
              </span>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 HAR CULTURAL FOUNDATION LTD · HAR 文化基金会</span>
          {lang === "zh" && <span>中文版为译文，如与英文版有出入，以英文版为准。</span>}
          <span className="sp" />
          <Link href={to(lang, "/governance")}>{t("Governance & reports", "治理与报告")}</Link>
        </div>
      </footer>
    </>
  );
}
