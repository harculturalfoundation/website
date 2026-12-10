import pages from "@/lib/pages.json";
import type { Img } from "@/lib/types";
import { Band, Figure, PageHero, SubNav, SupportCard, TCard } from "./blocks";

type Slug = keyof typeof pages;

const CONFIG: Record<Slug, { title: string; crumb: string; hero: Img; caption: string; position?: string; figure: Img; figureCaption: string; teaser: string }> = {
  "about-us": {
    title: "About Us",
    crumb: "About",
    hero: { src: "/img/h204.jpg", alt: "Audience gathered on the lawn for the HOPE concert, HAR Creative Week 2026" },
    caption: "HOPE community concert, HAR Creative Week 2026",
    figure: { src: "/img/h145.jpg", alt: "Exhibition tour, HAR Creative Week 2026" },
    figureCaption: "Exhibition tour, HAR Creative Week 2026",
    teaser: "Who we are, established 2025",
  },
  "our-mission": {
    title: "Our Mission",
    crumb: "About",
    hero: { src: "/img/h89.jpg", alt: "Young people holding up their cyanotype prints in the garden" },
    caption: "Cyanotype workshop, HAR Creative Week 2026",
    figure: { src: "/img/h76.jpg", alt: "Cyanotype prints drying on the path" },
    figureCaption: "Cyanotype prints drying on the path",
    teaser: "Our charitable purposes",
  },
  "our-vision": {
    title: "Vision & Values",
    crumb: "About",
    hero: { src: "/img/h194.jpg", alt: "Visitors gathered on the lawn during HAR Creative Week" },
    caption: "HAR Creative Week 2026, Box Hill",
    figure: { src: "/img/h140.jpg", alt: "A visitor at the group exhibition" },
    figureCaption: "A visitor at the group exhibition",
    teaser: "What guides our work",
  },
  harbookclub: {
    title: "HAR Book Club",
    crumb: "Programs",
    hero: { src: "/img/h92.jpg", alt: "A lecture in the HAR Book Club reading room" },
    caption: "Evening culture lecture in the reading room",
    position: "28% 50%",
    figure: { src: "/img/o38.jpg", alt: "The HAR Book Club reading room" },
    figureCaption: "The HAR Book Club reading room",
    teaser: "Our reading room in Box Hill",
  },
};

export function aboutMeta(slug: Slug) {
  const c = CONFIG[slug];
  return { title: c.title, description: pages[slug].lede, openGraph: { images: [c.hero.src] } };
}

/** The four pages carried over from the old site. Text is verbatim from harfoundation.org.au (lib/pages.json). */
export function AboutPage({ slug }: { slug: Slug }) {
  const c = CONFIG[slug];
  const { lede, blocks } = pages[slug];
  const others = (Object.keys(CONFIG) as Slug[]).filter((k) => k !== slug).slice(0, 3);
  return (
    <>
      <PageHero img={c.hero} title={c.title} crumb={c.crumb} caption={c.caption} position={c.position} />
      <SubNav current={`/${slug}`} />
      <Band>
        <p className="statement acc">{lede}</p>
      </Band>
      <Band top={false}>
        <div className="prose col" dangerouslySetInnerHTML={{ __html: blocks[0] }} />
        <Figure img={c.figure} caption={c.figureCaption} />
        {blocks[1] && <div className="prose col" dangerouslySetInnerHTML={{ __html: blocks[1] }} />}
      </Band>
      <Band top={false}>
        <SupportCard />
      </Band>
      <Band top={false}>
        <p className="label">Continue exploring</p>
        <div className="more">
          {others.map((k) => (
            <TCard key={k} href={`/${k}`} img={CONFIG[k].hero} title={CONFIG[k].title} text={CONFIG[k].teaser} />
          ))}
        </div>
      </Band>
    </>
  );
}
