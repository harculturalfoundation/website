"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useScrolledPast } from "@/lib/client-hooks";
import { pick, splitPath, to, type Lang } from "@/lib/i18n";
import { Logo } from "./Logo";
import { CW_URL } from "@/lib/site";

const ABOUT = [
  { href: "/about-us", label: ["About Us", "关于我们"], note: ["Who we are, established 2025", "我们是谁，成立于 2025 年"] },
  { href: "/our-mission", label: ["Our Mission", "我们的使命"], note: ["Our charitable purposes", "我们的慈善宗旨"] },
  { href: "/our-vision", label: ["Vision & Values", "愿景与价值观"], note: ["What guides our work", "指引我们工作的理念"] },
  { href: "/governance", label: ["Governance", "治理与公开信息"], note: ["ACNC, DGR and reporting", "ACNC、DGR 与报告"] },
] as const;
const MAIN = [
  { href: "/harbookclub", label: ["HAR Book Club", "山书坊"] },
  { href: "/whats-on", label: ["What’s On", "活动"] },
  { href: "/journal", label: ["Journal", "山书心声"] },
] as const;

export function Header({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const tp = ([en, zh]: readonly [string, string]) => t(en, zh);
  const { path } = splitPath(usePathname());
  const home = path === "/";
  const solid = useScrolledPast(40);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(path);
  // Close the menu after navigating
  if (open && openedAt !== path) {
    setOpen(false);
    setOpenedAt(path);
  }

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const cur = (href: string) => (path === href || path.startsWith(href + "/") ? "page" : undefined);

  return (
    <>
      <header className={`mast${home ? " over" : ""}${solid ? " solid" : ""}`}>
        <div className="wrap">
          <Link className="brand" href={to(lang, "/")} aria-label={t("HAR Cultural Foundation home", "HAR 文化基金会首页")}>
            <Logo />
          </Link>
          <nav className="nav" aria-label={t("Main", "主导航")}>
            <div className="dd">
              <button type="button" aria-haspopup="true">{t("About", "关于")}</button>
              <div className="ddm">
                {ABOUT.map((a) => (
                  <Link key={a.href} href={to(lang, a.href)} aria-current={cur(a.href)}>
                    {tp(a.label)}
                    <small>{tp(a.note)}</small>
                  </Link>
                ))}
              </div>
            </div>
            {MAIN.map((a) => (
              <Link key={a.href} href={to(lang, a.href)} aria-current={cur(a.href)}>
                {tp(a.label)}
              </Link>
            ))}
            <a href={CW_URL} target="_blank" rel="noopener">{t("Creative Week ↗", "创意文化周 ↗")}</a>
            <Link href={to(lang, "/contact")} aria-current={cur("/contact")}>{t("Visit", "到访")}</Link>
          </nav>
          <nav className="lang" aria-label={t("Language", "语言")}>
            <Link href={to("en", path)} hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined}>EN</Link>
            <Link href={to("zh", path)} hrefLang="zh-Hans" lang="zh-Hans" aria-current={lang === "zh" ? "true" : undefined}>中文</Link>
          </nav>
          <Link className="pill plain" href={to(lang, "/support")}>{t("Donate", "捐款")}</Link>
          <button className="burger" type="button" aria-label={t("Open menu", "打开菜单")} aria-expanded={open} onClick={() => { setOpenedAt(path); setOpen(true); }}>
            <span />
            <span />
          </button>
        </div>
      </header>
      {open && (
        <div className="sheet open" role="dialog" aria-modal="true" aria-label={t("Menu", "菜单")}>
          <div className="top">
            <Link className="brand" href={to(lang, "/")}><Logo /></Link>
            <button className="burger" style={{ display: "block", margin: 0 }} type="button" aria-label={t("Close menu", "关闭菜单")} onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="grp">
            <div><h4>{t("About", "关于")}</h4>{ABOUT.map((a) => <Link key={a.href} href={to(lang, a.href)}>{tp(a.label)}</Link>)}</div>
            <div><h4>{t("Programs", "项目")}</h4>{MAIN.map((a) => <Link key={a.href} href={to(lang, a.href)}>{tp(a.label)}</Link>)}<a href={CW_URL}>{t("Creative Week ↗", "创意文化周 ↗")}</a></div>
            <div><h4>{t("Get involved", "参与支持")}</h4><Link href={to(lang, "/support")}>{t("Donate", "捐款")}</Link><Link href={to(lang, "/support#partner")}>{t("Partner with us", "与我们合作")}</Link><Link href={to(lang, "/contact")}>{t("Visit & contact", "到访与联系")}</Link></div>
          </div>
        </div>
      )}
    </>
  );
}
