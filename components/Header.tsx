"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang, useScrolledPast } from "@/lib/client-hooks";
import { Logo } from "./Logo";
import { CW_URL } from "@/lib/site";

const ABOUT = [
  { href: "/about-us", label: "About Us", note: "Who we are, established 2025" },
  { href: "/our-mission", label: "Our Mission", note: "Our charitable purposes" },
  { href: "/our-vision", label: "Vision & Values", note: "What guides our work" },
  { href: "/governance", label: "Governance", note: "ACNC, DGR and reporting" },
];
const MAIN = [
  { href: "/harbookclub", label: "HAR Book Club" },
  { href: "/whats-on", label: "What’s On" },
  { href: "/journal", label: "Journal" },
];

export function Header() {
  const path = usePathname();
  const home = path === "/";
  const solid = useScrolledPast(40);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useLang();
  const [openedAt, setOpenedAt] = useState(path);
  // Close the menu after navigating
  if (open && openedAt !== path) {
    setOpen(false);
    setOpenedAt(path);
  }

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
  }, [lang]);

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
          <Link className="brand" href="/" aria-label="HAR Cultural Foundation home">
            <Logo />
          </Link>
          <nav className="nav" aria-label="Main">
            <div className="dd">
              <button type="button" aria-haspopup="true">About</button>
              <div className="ddm">
                {ABOUT.map((a) => (
                  <Link key={a.href} href={a.href} aria-current={cur(a.href)}>
                    {a.label}
                    <small>{a.note}</small>
                  </Link>
                ))}
              </div>
            </div>
            {MAIN.map((a) => (
              <Link key={a.href} href={a.href} aria-current={cur(a.href)}>
                {a.label}
              </Link>
            ))}
            <a href={CW_URL} target="_blank" rel="noopener">Creative Week ↗</a>
            <Link href="/contact" aria-current={cur("/contact")}>Visit</Link>
          </nav>
          <div className="lang" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
          </div>
          <Link className="pill plain" href="/support">Donate</Link>
          <button className="burger" type="button" aria-label="Open menu" aria-expanded={open} onClick={() => { setOpenedAt(path); setOpen(true); }}>
            <span />
            <span />
          </button>
        </div>
      </header>
      {lang === "zh" && <div className="zhnote">中文版正在建设中。上线后，此按钮将切换为完整的中文页面。</div>}
      {open && (
        <div className="sheet open" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="top">
            <Link className="brand" href="/"><Logo /></Link>
            <button className="burger" style={{ display: "block", margin: 0 }} type="button" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="grp">
            <div><h4>About</h4>{ABOUT.map((a) => <Link key={a.href} href={a.href}>{a.label}</Link>)}</div>
            <div><h4>Programs</h4>{MAIN.map((a) => <Link key={a.href} href={a.href}>{a.label}</Link>)}<a href={CW_URL}>Creative Week ↗</a></div>
            <div><h4>Get involved</h4><Link href="/support">Donate</Link><Link href="/support#partner">Partner with us</Link><Link href="/contact">Visit &amp; contact</Link></div>
          </div>
        </div>
      )}
    </>
  );
}
