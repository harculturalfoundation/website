import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { pick, to, type Lang } from "@/lib/i18n";
import type { Img } from "@/lib/types";
import { Words } from "./Words";

/** Two portrait photos side by side. */
export function FigurePair({ imgs, caption }: { imgs: [Img, Img]; caption?: string }) {
  return (
    <figure className="brk pair">
      <div>
        {imgs.map((im) => (
          <Image key={im.src} src={im.src} alt={im.alt} width={900} height={1125} sizes="(max-width:700px) 92vw, 680px" />
        ))}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Full-bleed image filling a positioned parent. */
export function Fill({ img, sizes = "100vw", priority, position }: { img: Img; sizes?: string; priority?: boolean; position?: string }) {
  return <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} style={position ? { objectPosition: position } : undefined} />;
}

export function PageHero({ lang, img, title, crumb, caption, position, short }: { lang: Lang; img: Img; title: string; crumb: ReactNode; caption?: string; position?: string; short?: boolean }) {
  return (
    <section className="phero" style={short ? { height: "min(62svh,600px)" } : undefined}>
      <Fill img={img} priority position={position} />
      <div className="in">
        <p className="crumb">
          <Link href={to(lang, "/")}>{pick(lang)("Home", "首页")}</Link> / {crumb}
        </p>
        <h1>{title}</h1>
      </div>
      {caption && <span className="cap">{caption}</span>}
    </section>
  );
}

export function PageTitle({ lang, title, crumb, lede }: { lang: Lang; title: string; crumb: ReactNode; lede?: ReactNode }) {
  return (
    <section className="ptitle">
      <div className="wrap">
        <p className="crumb">
          <Link href={to(lang, "/")}>{pick(lang)("Home", "首页")}</Link> / {crumb}
        </p>
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
      </div>
    </section>
  );
}

const ABOUT_NAV = [
  ["/about-us", "About Us", "关于我们"],
  ["/our-mission", "Our Mission", "我们的使命"],
  ["/our-vision", "Vision & Values", "愿景与价值观"],
  ["/harbookclub", "HAR Book Club", "山书坊"],
  ["/governance", "Governance", "治理与公开信息"],
] as const;

export function SubNav({ lang, current }: { lang: Lang; current: string }) {
  const t = pick(lang);
  return (
    <nav className="subnav" aria-label={t("About HAR", "关于 HAR")}>
      {ABOUT_NAV.map(([href, en, zh]) => (
        <Link key={href} href={to(lang, href)} aria-current={href === current ? "page" : undefined}>
          {t(en, zh)}
        </Link>
      ))}
    </nav>
  );
}

export function TCard({ href, img, chip, title, text, external }: { href: string; img?: Img; chip?: ReactNode; title: string; text?: string; external?: boolean }) {
  const inner = (
    <>
      {img && <Fill img={img} sizes="(max-width:600px) 90vw, 380px" />}
      {chip && <span className="chip">{chip}</span>}
      <div>
        <h3>{title}</h3>
        {text && <p>{text}</p>}
      </div>
    </>
  );
  return external ? (
    <a className="tcard" href={href} target="_blank" rel="noopener">{inner}</a>
  ) : (
    <Link className="tcard" href={href}>{inner}</Link>
  );
}

export function Story({ href, img, title, small, chip }: { href: string; img: Img; title: string; small?: string; chip?: string }) {
  return (
    <Link className="story" href={href}>
      <Fill img={img} sizes="(max-width:600px) 90vw, 33vw" />
      {chip && <span className="chip">{chip}</span>}
      <div>
        <h3>{title}</h3>
        {small && <small>{small}</small>}
      </div>
    </Link>
  );
}

export function SupportCard({ lang, title, img }: { lang: Lang; title?: string; img?: Img }) {
  const t = pick(lang);
  return (
    <div className="fcard">
      <div className="im people">
        <Fill
          img={img ?? { src: "/img/c-family-tree.jpg", alt: t("Three generations of a family by a tree in the garden", "一家三代在花园的树旁") }}
          sizes="(max-width:900px) 100vw, 540px"
          position="50% 39%"
        />
      </div>
      <div className="tx">
        <h2><Words lang={lang}>{title ?? t("Support the Foundation", "支持基金会")}</Words></h2>
        <p>{t("HAR Cultural Foundation Ltd is endorsed as a Deductible Gift Recipient for HAR Public Library, known as HAR Book Club. Gifts of $2 or more to the library are tax deductible in Australia.", "HAR 文化基金会旗下的 HAR Public Library（即山书坊 HAR Book Club）具有可抵税捐赠接收资格（DGR）。在澳大利亚，捐给该图书馆 2 澳元或以上的款项可抵扣税款。")}</p>
        <p style={{ marginTop: 12 }}>
          <Link className="pill" href={to(lang, "/support")}>{t("Discover ways to support", "了解支持方式")}</Link>
        </p>
      </div>
    </div>
  );
}

export function Band({ children, top = true, className = "" }: { children: ReactNode; top?: boolean; className?: string }) {
  return (
    <section className={`band ${className}`} style={top ? undefined : { paddingTop: 0 }}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Figure({ img, caption, position }: { img: Img; caption?: string; position?: string }) {
  return (
    <figure className="brk">
      <Image src={img.src} alt={img.alt} width={1600} height={900} sizes="(max-width:1400px) 92vw, 1360px" style={position ? { objectPosition: position } : undefined} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
