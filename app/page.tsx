import Link from "next/link";
import { getEvents, getPosts } from "@/lib/content";
import { CW_URL } from "@/lib/site";
import { Fill, Story, SupportCard } from "@/components/blocks";
import { EventRail, HeroVideo } from "@/components/HomeClient";

/** Shown in the story wall until six Journal stories are published. Real photographs from HAR Creative Week 2026. */
const PHOTO_WALL = [
  { src: "/img/h245.jpg", alt: "The words 家的定義 on the exhibition wall", title: "— what does home mean?", small: "Interactive installation" },
  { src: "/img/h237.jpg", alt: "A singer in rehearsal", title: "— HOPE 2026", small: "Community concert" },
  { src: "/img/h246.jpg", alt: "A ceramic vessel with a flowering branch", title: "— group exhibition", small: "Diaspora & Reunion" },
  { src: "/img/h100.jpg", alt: "A lecture in the reading room", title: "— culture lectures", small: "Four evenings of talks" },
  { src: "/img/h83.jpg", alt: "A cyanotype print drying on a line", title: "— printing with sunlight", small: "Cyanotype workshop" },
  { src: "/img/h234.jpg", alt: "Hands at a piano keyboard", title: "— music", small: "Rehearsal" },
];

export default async function Home() {
  const [events, posts] = await Promise.all([getEvents(), getPosts()]);
  const stories = posts.length >= 6;
  const wall = stories
    ? posts.slice(0, 6).map((p) => ({ href: `/journal/${p.slug}`, img: p.image, title: `— ${p.title}`, small: p.excerpt }))
    : PHOTO_WALL.map((p) => ({ href: CW_URL, img: { src: p.src, alt: p.alt }, title: p.title, small: `${p.small} · HAR Creative Week 2026` }));

  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="in">
          <h1>Building Belonging Through Culture, Reading, and Community</h1>
          <p>A Creative Space to Belong, Connect, and Grow</p>
        </div>
        <span className="cue">Cyanotype workshop, HAR Creative Week 2026</span>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="statement acc">HAR Cultural Foundation is a not-for-profit organisation committed to advancing public welfare and culture in Australia.</p>
          <p className="center" style={{ margin: "40px 0 0" }}>
            <Link className="pill" href="/support">Support the Foundation</Link>
          </p>
          <div className="about">
            <p>We support newly arrived migrants and their families by strengthening social inclusion, community participation, and family wellbeing. At the same time, we foster cultural expression and intercultural understanding, helping communities appreciate and preserve Chinese cultural heritage within a harmonious multicultural society.</p>
            <p>Our programs create practical pathways for belonging—through reading, education, community gatherings, and collaborative initiatives that connect people across generations and cultures. We exist to serve the public good, working alongside local partners and community members to build stronger, more connected communities.</p>
          </div>
        </div>
      </section>

      <section className="railsec">
        <div className="railin">
          <p className="label">What’s On at HAR</p>
          <EventRail events={events} />
          <p className="center" style={{ margin: "32px 0 0", paddingRight: "var(--pad)" }}>
            <Link className="pill" href="/whats-on">See all events</Link>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="statement">Advancing public welfare and cultural understanding in a multicultural Australia.</p>
          <div className="three">
            <article>
              <h3>Our Vision</h3>
              <p>A flourishing multicultural community where people—especially newly arrived migrants and vulnerable individuals—experience belonging, wellbeing, and hope, and where cultural heritage and intercultural understanding enrich the public life of Australia.</p>
              <Link className="pill line" href="/our-vision">Learn More</Link>
            </article>
            <article>
              <h3>Our Mission</h3>
              <p>HAR Cultural Foundation Ltd operates exclusively for charitable purposes by advancing social and public welfare and promoting culture. The Foundation seeks to relieve disadvantage experienced by newly arrived migrants and their families, support vulnerable individuals—including youth and older people—and strengthen social inclusion, community participation, and family wellbeing.</p>
              <p>At the same time, it fosters cultural expression, promotes intercultural understanding, supports the preservation of Chinese cultural heritage within Australia, and contributes to a harmonious and inclusive multicultural society.</p>
              <Link className="pill line" href="/our-mission">Learn More</Link>
            </article>
            <article>
              <h3>Who we are</h3>
              <p>We deliver reading, education, and community-based cultural programs that support migrant integration, strengthen family and community wellbeing, and encourage cross-cultural dialogue. Our initiatives include reading groups, cultural events, community gatherings, and collaborative projects with churches, schools, and local organisations.</p>
              <Link className="pill line" href="/about-us">Learn More</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="fcard">
            <div className="im">
              <Fill img={{ src: "/img/h83.jpg", alt: "A cyanotype print drying on a line in the garden" }} sizes="(max-width:900px) 100vw, 540px" />
            </div>
            <div className="tx cwtx">
              <p className="label" style={{ color: "#6a665f", marginBottom: 14 }}>Annual program</p>
              <h2>HAR Creative Week</h2>
              <p>The Foundation’s annual interdisciplinary festival of design, art, photography, illustration, music, architecture, film and writing. In 2026, Diaspora &amp; Reunion brought eight free events to Box Hill over six days. Next: Weakness &amp; Strength, 2027.</p>
              <div className="stats" style={{ margin: "20px 0 28px" }}>
                <div><b>6</b><span>days</span></div>
                <div><b>8</b><span>free events</span></div>
                <div><b>10</b><span>artists</span></div>
                <div><b>4</b><span>lectures</span></div>
              </div>
              <a className="pill ext" href={CW_URL} target="_blank" rel="noopener">Visit harcreativeweek.com</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: "clamp(40px,6vw,96px)" }}>
        <div className="wrap wall">
          <h2>{stories ? "Explore the stories of the HAR Book Club" : "Moments from HAR Creative Week 2026"}</h2>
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
            <Link className="pill solid" href="/journal">{stories ? "Discover all stories" : "Read the Journal"}</Link>
          </p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: "clamp(40px,6vw,96px)" }}>
        <div className="wrap">
          <p className="statement" style={{ maxWidth: "15em" }}>Through reading, culture, and community, we help people find belonging—and help communities grow stronger together.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SupportCard title="Help a new family find belonging." />
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap visit">
          <div>
            <h3>Open Hours</h3>
            <p className="big">Tuesday to Thursday<br />10:00 am – 5:00 pm</p>
          </div>
          <div>
            <h3>Admission</h3>
            <p>Open to all members of the general public.</p>
            <p>Free admission, on-site reading, and study.</p>
          </div>
          <div>
            <h3>The physical address</h3>
            <p>Rejoice Hall, 2-6 Oxford Street, Box Hill.</p>
            <p>Feel free to contact us with any questions.</p>
            <Link className="tlink" href="/contact">Plan your visit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
