import type { Metadata } from "next";
import pages from "@/lib/pages.json";
import pagesZh from "@/lib/pages.zh.json";
import { breadcrumbLd, libraryLd, organizationLd, pageMeta, share } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { pick, to, type Lang } from "@/lib/i18n";
import { Words } from "@/components/Words";
import type { Img } from "@/lib/types";
import { Band, Figure, FigurePair, PageHero, SubNav, SupportCard, TCard } from "./blocks";

type Slug = keyof typeof pages;

type Config = { title: string; crumb: string; hero: Img; caption: string; position?: string; figure: Img; figureCaption: string; pair?: [Img, Img]; figurePosition?: string; teaser: string };

const config = (t: ReturnType<typeof pick>): Record<Slug, Config> => ({
  "about-us": {
    title: t("About Us", "关于我们"),
    crumb: t("About", "关于"),
    hero: { src: "/img/h204.jpg", alt: t("Audience gathered on the lawn for the HOPE concert, HAR Creative Week 2026", "观众在草地上欣赏 HOPE 音乐会，山书坊创意文化周 2026") },
    caption: t("HOPE community concert, HAR Creative Week 2026", "HOPE 社区音乐会，山书坊创意文化周 2026"),
    figure: { src: "/img/h145.jpg", alt: t("Exhibition tour, HAR Creative Week 2026", "展览导览，山书坊创意文化周 2026") },
    figureCaption: t("Exhibition tour, HAR Creative Week 2026", "展览导览，山书坊创意文化周 2026"),
    teaser: t("Who we are, established 2025", "我们是谁，成立于 2025 年"),
  },
  "our-mission": {
    title: t("Our Mission", "我们的使命"),
    crumb: t("About", "关于"),
    hero: { src: "/img/m-guqin.jpg", alt: t("A guqin player performing to an audience", "古琴演奏者面向观众演出") },
    caption: "",
    figure: { src: "/img/m-tea.jpg", alt: t("Two porcelain tea cups on a dark table", "深色桌面上的两只白瓷盖碗") },
    figureCaption: "",
    figurePosition: "50% 42%",
    teaser: t("Our charitable purposes", "我们的慈善宗旨"),
  },
  "our-vision": {
    title: t("Vision & Values", "愿景与价值观"),
    crumb: t("About", "关于"),
    hero: { src: "/img/c-making.jpg", alt: t("Two participants sketching a design among leaves and found objects", "两位参与者在枝叶与日常物件间勾画设计") },
    caption: t("Cyanotype workshop, HAR Creative Week 2026", "蓝晒工作坊，山书坊创意文化周 2026"),
    figure: { src: "/img/c-group.jpg", alt: t("Four young participants with the everyday objects they brought to print", "四位年轻参与者拿着用来制作蓝晒的日常物件") },
    figureCaption: t("Participants at HAR Creative Week 2026", "山书坊创意文化周 2026 的参与者"),
    pair: [
      { src: "/img/c-group.jpg", alt: t("Four young participants with the everyday objects they brought to print", "四位年轻参与者拿着用来制作蓝晒的日常物件") },
      { src: "/img/c-family-tree.jpg", alt: t("Three generations of a family by a tree in the garden", "一家三代在花园的树旁") },
    ],
    teaser: t("What guides our work", "指引我们工作的理念"),
  },
  harbookclub: {
    title: t("HAR Book Club", "山书坊"),
    crumb: t("Programs", "项目"),
    hero: { src: "/img/o07.jpg", alt: t("The entrance hall of HAR Book Club, with the 山書坊 sign", "山书坊入口大厅与“山書坊”招牌") },
    caption: t("The entrance to HAR Book Club, Box Hill", "位于 Box Hill 的山书坊入口"),
    position: "50% 58%",
    figure: { src: "/img/o22.jpg", alt: t("Rows of bookshelves in the HAR Book Club reading room", "山书坊阅览室里的一排排书架") },
    figureCaption: t("The reading room", "阅览室"),
    teaser: t("Our reading room in Box Hill", "我们在 Box Hill 的阅览室"),
  },
});

/** Search titles and descriptions. The headings and text on the pages themselves stay as they were on the old site. */
const search = (t: ReturnType<typeof pick>): Record<Slug, { title: string; description: string; image: keyof ReturnType<typeof share> }> => ({
  "about-us": {
    title: t("About Us: Registered Charity, Melbourne", "关于我们：墨尔本注册慈善机构"),
    description: t("HAR Cultural Foundation Ltd is an Australian registered charity strengthening communities through reading, culture, education and human connection.", "HAR 文化基金会是澳大利亚注册慈善机构，通过阅读、文化、教育与真诚的人际联结，增进公共福祉，凝聚社区力量。"),
    image: "home",
  },
  "our-mission": {
    title: t("Our Mission: Reading, Culture & Community", "我们的使命：阅读、文化与社区"),
    description: t("Meet through reading, grow through culture, and build a community of belonging. The charitable purposes of HAR Cultural Foundation in Melbourne.", "在阅读中相遇，在文化中成长，共建有归属感的社区。了解 HAR 文化基金会在墨尔本的慈善宗旨。"),
    image: "mission",
  },
  "our-vision": {
    title: t("Vision & Values: Multicultural Belonging", "愿景与价值观：多元文化中的归属"),
    description: t("We envision a flourishing multicultural community where newly arrived migrants and vulnerable individuals experience belonging, wellbeing and hope.", "我们期盼一个蓬勃发展的多元文化社区，让新移民和弱势人士体会到真正的归属、福祉与希望。"),
    image: "vision",
  },
  harbookclub: {
    title: t("HAR Book Club: Reading Room in Box Hill", "山书坊 HAR Book Club：Box Hill 阅览室"),
    description: t("A community library and cultural space in Box Hill, Melbourne, where people from diverse backgrounds gather, read and connect. Free admission.", "山书坊（HAR Book Club）是墨尔本 Box Hill 的社区图书馆与文化空间，邀请不同背景的人们相聚、阅读、彼此联结。免费入场。"),
    image: "bookclub",
  },
});

export function aboutMeta(slug: Slug, lang: Lang): Metadata {
  const { title, description, image } = search(pick(lang))[slug];
  return pageMeta({ lang, path: `/${slug}`, title, description, image: share(lang)[image] });
}

/** The four pages carried over from the old site. English text is verbatim from harfoundation.org.au (lib/pages.json); lib/pages.zh.json is its Chinese translation. */
export function AboutPage({ slug, lang }: { slug: Slug; lang: Lang }) {
  const t = pick(lang);
  const all = config(t);
  const c = all[slug];
  const { lede, blocks } = (lang === "zh" ? pagesZh : pages)[slug];
  const others = (Object.keys(all) as Slug[]).filter((k) => k !== slug).slice(0, 3);
  return (
    <>
      <JsonLd items={[breadcrumbLd(lang, [c.title, `/${slug}`]), ...(slug === "harbookclub" ? [libraryLd()] : slug === "about-us" ? [organizationLd()] : [])]} />
      <PageHero lang={lang} img={c.hero} title={c.title} crumb={c.crumb} caption={c.caption || undefined} position={c.position} />
      <SubNav lang={lang} current={`/${slug}`} />
      <Band>
        <p className="statement acc"><Words lang={lang}>{lede}</Words></p>
      </Band>
      <Band top={false}>
        <div className="prose col" dangerouslySetInnerHTML={{ __html: blocks[0] }} />
        {c.pair ? <FigurePair imgs={c.pair} caption={c.figureCaption} /> : <Figure img={c.figure} caption={c.figureCaption || undefined} position={c.figurePosition} />}
        {blocks[1] && <div className="prose col" dangerouslySetInnerHTML={{ __html: blocks[1] }} />}
      </Band>
      <Band top={false}>
        <SupportCard
          lang={lang}
          // Vision & Values already shows the family photo just above
          img={slug === "our-vision" ? { src: "/img/c-together.jpg", alt: t("Two friends arm in arm watching the outdoor concert", "两位朋友搭着肩观看户外音乐会") } : undefined}
        />
      </Band>
      <Band top={false}>
        <p className="label">{t("Continue exploring", "继续浏览")}</p>
        <div className="more">
          {others.map((k) => (
            <TCard key={k} href={to(lang, `/${k}`)} img={all[k].hero} title={all[k].title} text={all[k].teaser} />
          ))}
        </div>
      </Band>
    </>
  );
}
