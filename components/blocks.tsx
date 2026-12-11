import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Img } from "@/lib/types";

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

export function PageHero({ img, title, crumb, caption, position, short }: { img: Img; title: string; crumb: ReactNode; caption?: string; position?: string; short?: boolean }) {
  return (
    <section className="phero" style={short ? { height: "min(62svh,600px)" } : undefined}>
      <Fill img={img} priority position={position} />
      <div className="in">
        <p className="crumb">
          <Link href="/">Home</Link> / {crumb}
        </p>
        <h1>{title}</h1>
      </div>
      {caption && <span className="cap">{caption}</span>}
    </section>
  );
}

export function PageTitle({ title, crumb, lede }: { title: string; crumb: ReactNode; lede?: ReactNode }) {
  return (
    <section className="ptitle">
      <div className="wrap">
        <p className="crumb">
          <Link href="/">Home</Link> / {crumb}
        </p>
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
      </div>
    </section>
  );
}

const ABOUT_NAV = [
  ["/about-us", "About Us"],
  ["/our-mission", "Our Mission"],
  ["/our-vision", "Vision & Values"],
  ["/harbookclub", "HAR Book Club"],
  ["/governance", "Governance"],
] as const;

export function SubNav({ current }: { current: string }) {
  return (
    <nav className="subnav" aria-label="About HAR">
      {ABOUT_NAV.map(([href, label]) => (
        <Link key={href} href={href} aria-current={href === current ? "page" : undefined}>
          {label}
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

export function SupportCard({ title = "Support the Foundation" }: { title?: string }) {
  return (
    <div className="fcard">
      <div className="im">
        <Fill img={{ src: "/img/h74.jpg", alt: "A family at the Creative Week cyanotype workshop" }} sizes="(max-width:900px) 100vw, 540px" position="40% 40%" />
      </div>
      <div className="tx">
        <h2>{title}</h2>
        <p>HAR Cultural Foundation Ltd is endorsed as a Deductible Gift Recipient. Donations of $2 or more are tax deductible in Australia.</p>
        <p style={{ marginTop: 12 }}>
          <Link className="pill" href="/support">Discover ways to support</Link>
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
