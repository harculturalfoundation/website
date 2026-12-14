import type { Metadata } from "next";
import Link from "next/link";
import { getEvents, getPosts } from "@/lib/content";
import { CW_URL } from "@/lib/site";
import { Fill, Story, SupportCard } from "@/components/blocks";
import { EventRail } from "@/components/HomeClient";
import { HeroSlides } from "@/components/HeroSlides";
import { organizationLd, pageMeta, websiteLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { pick, to, type Lang } from "@/lib/i18n";
import { Words } from "@/components/Words";

/** Shown in the story wall until six Journal stories are published. Real photographs from HAR Creative Week 2026. */
const photoWall = (t: ReturnType<typeof pick>) => [
  { src: "/img/h245.jpg", alt: t("The words 家的定義 on the exhibition wall", "展墙上的“家的定義”"), title: t("— what does home mean?", "— 家的定义"), small: t("Interactive installation", "互动装置") },
  { src: "/img/stage.jpg", alt: t("Two musicians performing on the outdoor stage", "两位音乐人在户外舞台上演出"), title: t("— HOPE 2026", "— HOPE 2026"), small: t("Community concert", "社区音乐会") },
  { src: "/img/h246.jpg", alt: t("A ceramic vessel with a flowering branch", "插着花枝的陶瓷器皿"), title: t("— group exhibition", "— 主题艺术展"), small: t("Diaspora & Reunion", "《流散与团圆》") },
  { src: "/img/h100.jpg", alt: t("A lecture in the reading room", "阅览室里的讲座"), title: t("— culture lectures", "— 文化讲座"), small: t("Four evenings of talks", "四个夜晚的讲座") },
  { src: "/img/h83.jpg", alt: t("A cyanotype print drying on a line", "晾在绳上的蓝晒作品"), title: t("— printing with sunlight", "— 用阳光作画"), small: t("Cyanotype workshop", "蓝晒工作坊") },
  { src: "/img/h234.jpg", alt: t("Hands at a piano keyboard", "琴键上的双手"), title: t("— music", "— 音乐"), small: t("Rehearsal", "排练") },
];

export const homeMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return pageMeta({
    lang,
    path: "/",
    full: true,
    title: t("HAR Cultural Foundation | Building Belonging Through Culture, Reading, and Community", "HAR 文化基金会｜以文化、阅读与社区，共建归属"),
    description: t("A not-for-profit advancing public welfare and culture in Australia. Home of HAR Book Club and HAR Creative Week in Box Hill, Melbourne.", "HAR 文化基金会是澳大利亚非营利机构，致力于增进公共福祉与文化发展，旗下有山书坊与山书坊创意文化周，位于墨尔本 Box Hill。"),
  });
};

export async function HomeView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [events, posts] = await Promise.all([getEvents(lang), getPosts(lang)]);
  const stories = posts.length >= 6;
  const wall = stories
    ? posts.slice(0, 6).map((p) => ({ href: to(lang, `/journal/${p.slug}`), img: p.image, title: `— ${p.title}`, small: p.excerpt }))
    : photoWall(t).map((p) => ({ href: CW_URL, img: { src: p.src, alt: p.alt }, title: p.title, small: `${p.small} · ${t("HAR Creative Week 2026", "山书坊创意文化周 2026")}` }));

  return (
    <>
      <JsonLd items={[organizationLd(), websiteLd()]} />
      <section className="hero">
        <HeroSlides lang={lang} />
        <div className="in">
          <h1>{t("Building Belonging Through Culture, Reading, and Community", "以文化、阅读与社区，共建归属")}</h1>
          <p>{t("A Creative Space to Belong, Connect, and Grow", "一个让人归属、联结与成长的创意空间")}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="statement acc"><Words lang={lang}>{t("HAR Cultural Foundation is a not-for-profit organisation committed to advancing public welfare and culture in Australia.", "HAR 文化基金会是一家非营利机构，致力于增进澳大利亚的公共福祉与文化发展。")}</Words></p>
          <p className="center" style={{ margin: "40px 0 0" }}>
            <Link className="pill" href={to(lang, "/support")}>{t("Support the Foundation", "支持基金会")}</Link>
          </p>
          <div className="about">
            <p>{t("We support newly arrived migrants and their families by strengthening social inclusion, community participation, and family wellbeing. At the same time, we foster cultural expression and intercultural understanding, helping communities appreciate and preserve Chinese cultural heritage within a harmonious multicultural society.", "我们通过促进社会包容、社区参与和家庭福祉，支持新移民及其家庭。同时，我们培育文化表达与跨文化理解，帮助社区在和谐的多元文化社会中欣赏并传承中华文化遗产。")}</p>
            <p>{t("Our programs create practical pathways for belonging—through reading, education, community gatherings, and collaborative initiatives that connect people across generations and cultures. We exist to serve the public good, working alongside local partners and community members to build stronger, more connected communities.", "我们的项目通过阅读、教育、社区聚会与合作计划，联结不同世代与文化背景的人们，为建立归属感提供切实可行的途径。我们为公众利益而存在，与本地伙伴和社区成员携手，建设更有凝聚力、联系更紧密的社区。")}</p>
          </div>
        </div>
      </section>

      <section className="railsec">
        <div className="railin">
          <p className="label">{t("What’s On at HAR", "近期活动")}</p>
          <EventRail events={events} lang={lang} />
          <p className="center" style={{ margin: "32px 0 0", paddingRight: "var(--pad)" }}>
            <Link className="pill" href={to(lang, "/whats-on")}>{t("See all events", "查看全部活动")}</Link>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="statement"><Words lang={lang}>{t("Advancing public welfare and cultural understanding in a multicultural Australia.", "在多元文化的澳大利亚，增进公共福祉与文化理解。")}</Words></p>
          <div className="three">
            <article>
              <h3>{t("Our Vision", "我们的愿景")}</h3>
              <p>{t("A flourishing multicultural community where people—especially newly arrived migrants and vulnerable individuals—experience belonging, wellbeing, and hope, and where cultural heritage and intercultural understanding enrich the public life of Australia.", "一个蓬勃发展的多元文化社区：人们，尤其是新移民和弱势人士，在这里体会到归属、福祉与希望；文化遗产与跨文化理解丰富着澳大利亚的公共生活。")}</p>
              <Link className="pill line" href={to(lang, "/our-vision")}>{t("Learn More", "了解更多")}</Link>
            </article>
            <article>
              <h3>{t("Our Mission", "我们的使命")}</h3>
              <p>{t("HAR Cultural Foundation Ltd operates exclusively for charitable purposes by advancing social and public welfare and promoting culture. The Foundation seeks to relieve disadvantage experienced by newly arrived migrants and their families, support vulnerable individuals—including youth and older people—and strengthen social inclusion, community participation, and family wellbeing.", "HAR 文化基金会专为慈善目的而运作，致力于增进社会与公共福利，推动文化发展。基金会努力缓解新移民及其家庭所面临的困境，支持包括青少年与长者在内的弱势人士，并促进社会包容、社区参与和家庭福祉。")}</p>
              <p>{t("At the same time, it fosters cultural expression, promotes intercultural understanding, supports the preservation of Chinese cultural heritage within Australia, and contributes to a harmonious and inclusive multicultural society.", "同时，基金会培育文化表达，促进跨文化理解，支持中华文化遗产在澳大利亚的保存与传承，并为和谐包容的多元文化社会作出贡献。")}</p>
              <Link className="pill line" href={to(lang, "/our-mission")}>{t("Learn More", "了解更多")}</Link>
            </article>
            <article>
              <h3>{t("Who we are", "我们是谁")}</h3>
              <p>{t("We deliver reading, education, and community-based cultural programs that support migrant integration, strengthen family and community wellbeing, and encourage cross-cultural dialogue. Our initiatives include reading groups, cultural events, community gatherings, and collaborative projects with churches, schools, and local organisations.", "我们开展阅读、教育与社区文化项目，支持移民融入，增进家庭与社区福祉，鼓励跨文化对话。我们的项目包括读书小组、文化活动、社区聚会，以及与教会、学校和本地组织的合作计划。")}</p>
              <Link className="pill line" href={to(lang, "/about-us")}>{t("Learn More", "了解更多")}</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="fcard">
            <div className="im">
              <Fill img={{ src: "/img/birds.jpg", alt: t("A flock of birds flying in a circle against a blue sky", "一群飞鸟在蓝天下盘旋成圆") }} sizes="(max-width:900px) 100vw, 540px" />
            </div>
            <div className="tx cwtx">
              <p className="label" style={{ color: "#6a665f", marginBottom: 14 }}>{t("Annual program", "年度项目")}</p>
              <h2>{t("HAR Creative Week", "山书坊创意文化周")}</h2>
              <p>{t("The Foundation’s annual interdisciplinary festival of design, art, photography, illustration, music, architecture, film and writing. In 2026, Diaspora & Reunion brought eight free events to Box Hill over six days. Next: Weakness & Strength, 2027.", "基金会每年主办的跨领域创意文化节，涵盖设计、艺术、摄影、插画、音乐、建筑、电影与写作。2026 年以《流散与团圆》为题，六天内在 Box Hill 举办了八场免费活动。下一届：2027 年《软弱与刚强》。")}</p>
              <div className="stats" style={{ margin: "20px 0 28px" }}>
                <div><b>6</b><span>{t("days", "天")}</span></div>
                <div><b>8</b><span>{t("free events", "场免费活动")}</span></div>
                <div><b>12</b><span>{t("artists", "位艺术家")}</span></div>
                <div><b>4</b><span>{t("lectures", "场讲座")}</span></div>
                <div className="wide"><b>2000+</b><span>{t("people took part", "人到场参与")}</span></div>
              </div>
              <a className="pill ext" href={CW_URL} target="_blank" rel="noopener">{t("Visit harcreativeweek.com", "前往 harcreativeweek.com")}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: "clamp(40px,6vw,96px)" }}>
        <div className="wrap wall">
          <h2>{stories ? t("Explore the stories of the HAR Book Club", "山书坊的故事") : t("Moments from HAR Creative Week 2026", "山书坊创意文化周 2026 掠影")}</h2>
          <div className="cols">
            {[0, 1, 2].map((c) => (
              <div key={c}>
                {wall.slice(c * 2, c * 2 + 2).map((s) => (
                  <Story key={s.title} href={s.href} img={s.img} title={s.title} small={s.small} />
                ))}
              </div>
            ))}
          </div>
          <p className="center" style={{ margin: "40px 0 0" }}>
            <Link className="pill solid" href={to(lang, "/journal")}>{stories ? t("Discover all stories", "查看全部故事") : t("Read the Journal", "阅读《山书心声》")}</Link>
          </p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: "clamp(40px,6vw,96px)" }}>
        <div className="wrap">
          <p className="statement" style={{ maxWidth: "15em" }}><Words lang={lang}>{t("Through reading, culture, and community, we help people find belonging—and help communities grow stronger together.", "通过阅读、文化与社区，我们帮助人们找到归属，也帮助社区共同成长、更加坚韧。")}</Words></p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SupportCard lang={lang} title={t("Help a new family find belonging.", "帮助一个新家庭找到归属。")} />
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap visit">
          <div>
            <h3>{t("Open Hours", "开放时间")}</h3>
            <p className="big">{t("Tuesday to Thursday", "周二至周四")}<br />{t("10:00 am – 5:00 pm", "上午 10:00 – 下午 5:00")}</p>
          </div>
          <div>
            <h3>{t("Admission", "入场")}</h3>
            <p>{t("Open to all members of the general public.", "向所有公众开放。")}</p>
            <p>{t("Free admission, on-site reading, and study.", "免费入场，可在馆内阅读与学习。")}</p>
          </div>
          <div>
            <h3>{t("The physical address", "地址")}</h3>
            <p>Rejoice Hall, 2-6 Oxford Street, Box Hill.</p>
            <p>{t("Feel free to contact us with any questions.", "如有任何问题，欢迎与我们联系。")}</p>
            <Link className="tlink" href={to(lang, "/contact")}>{t("Plan your visit", "规划您的到访")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
