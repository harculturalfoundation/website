import pages from "@/lib/pages.json";
import type { Img } from "@/lib/types";
import { Band, Figure, FigurePair, PageHero, SubNav, SupportCard, TCard } from "./blocks";

type Slug = keyof typeof pages;

const CONFIG: Record<Slug, { title: string; crumb: string; hero: Img; caption: string; position?: string; figure: Img; figureCaption: string; pair?: [Img, Img]; figurePosition?: string; teaser: string }> = {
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
    hero: { src: "/img/m-guqin.jpg", alt: "A guqin player performing to an audience" },
    caption: "",
    figure: { src: "/img/m-tea.jpg", alt: "Two porcelain tea cups on a dark table" },
    figureCaption: "",
    figurePosition: "50% 42%",
    teaser: "Our charitable purposes",
  },
  "our-vision": {
    title: "Vision & Values",
    crumb: "About",
    hero: { src: "/img/c-making.jpg", alt: "Two participants sketching a design among leaves and found objects" },
    caption: "Cyanotype workshop, HAR Creative Week 2026",
    figure: { src: "/img/c-group.jpg", alt: "Four young participants with the everyday objects they brought to print" },
    figureCaption: "Participants at HAR Creative Week 2026",
    pair: [
      { src: "/img/c-group.jpg", alt: "Four young participants with the everyday objects they brought to print" },
      { src: "/img/c-family-tree.jpg", alt: "Three generations of a family by a tree in the garden" },
    ],
    teaser: "What guides our work",
  },
  harbookclub: {
    title: "HAR Book Club",
    crumb: "Programs",
    hero: { src: "/img/o07.jpg", alt: "The entrance hall of HAR Book Club, with the 山書坊 sign" },
    caption: "The entrance to HAR Book Club, Box Hill",
    position: "50% 58%",
    figure: { src: "/img/o22.jpg", alt: "Rows of bookshelves in the HAR Book Club reading room" },
    figureCaption: "The reading room",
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
      <PageHero img={c.hero} title={c.title} crumb={c.crumb} caption={c.caption || undefined} position={c.position} />
      <SubNav current={`/${slug}`} />
      <Band>
        <p className="statement acc">{lede}</p>
      </Band>
      <Band top={false}>
        <div className="prose col" dangerouslySetInnerHTML={{ __html: blocks[0] }} />
        {c.pair ? <FigurePair imgs={c.pair} caption={c.figureCaption} /> : <Figure img={c.figure} caption={c.figureCaption || undefined} position={c.figurePosition} />}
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
