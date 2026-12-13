import type { EventItem, Post } from "./types";

/**
 * Built-in content used until a Sanity project is connected
 * (NEXT_PUBLIC_SANITY_PROJECT_ID unset). Only real programme information is
 * listed here: HAR Creative Week 2027 (from the 2027 introduction) and the
 * HAR Creative Week 2026 programme. Weekly and one-off Book Club events are
 * added by staff in the CMS.
 */
const CW = "https://www.harcreativeweek.com/";

export const seedEvents: EventItem[] = [
  {
    slug: "creative-week-2027",
    title: "HAR Creative Week 2027 — Weakness & Strength", titleZh: "山书坊创意文化周 2027《软弱与刚强》",
    category: "Exhibition",
    date: "2027-12-31",
    dateTba: true,
    when: "Dates and venue to be announced", whenZh: "日期与地点待公布",
    summary: "A newly curated group exhibition of Melbourne migrant artists, with lectures, an artist conversation, a Mandarin tour and a community concert.",
    summaryZh: "新策划的墨尔本移民艺术家联展，配合文化讲座、艺术家对谈、中文导览和一场社区音乐会。",
    image: { src: "/img/painting.jpg", alt: "Painting from the 2026 group exhibition: a girl holding a glowing flower in tall grass", altZh: "2026 主题艺术展作品：女孩在高草中手捧发光的花" },
    externalUrl: CW,
  },
  { slug: "hope-2026", title: "HOPE 2026 Candlelight Outdoor Concert", titleZh: "HOPE 2026 草地烛光音乐会", category: "Music", date: "2026-09-19", when: "Saturday 4:30 pm · Box Hill", whenZh: "周六下午 4:30 · Box Hill", image: { src: "/img/h204.jpg", alt: "Audience at the outdoor concert", altZh: "户外音乐会的观众" }, externalUrl: CW },
  { slug: "mandarin-tour-2026", title: "Exhibition Guided Tour in Mandarin Chinese", titleZh: "展览中文导览", category: "Exhibition", date: "2026-09-19", when: "Saturday 3:00 pm", whenZh: "周六下午 3:00", image: { src: "/img/h145.jpg", alt: "An exhibition tour", altZh: "展览导览" }, externalUrl: CW },
  { slug: "artist-salon-2026", title: "Artist Salon by MCCC with HAR Creative Week", titleZh: "艺术家沙龙：MCCC × 山书坊创意文化周", category: "Talk", date: "2026-09-19", when: "Saturday 2:00 pm", whenZh: "周六下午 2:00", externalUrl: CW },
  { slug: "lecture-4-2026", title: "Culture Lecture 4 · Prof Yuanhua Yu", titleZh: "文化讲座（四）· 余元华教授", category: "Talk", date: "2026-09-17", when: "Thursday 7:30 – 8:30 pm", whenZh: "周四晚上 7:30 – 8:30", externalUrl: CW },
  { slug: "lecture-3-2026", title: "Culture Lecture 3 · Rev Dr Justin Tan", titleZh: "文化讲座（三）· 陈廷忠博士", category: "Talk", date: "2026-09-16", when: "Wednesday 7:30 – 8:30 pm", whenZh: "周三晚上 7:30 – 8:30", externalUrl: CW },
  { slug: "lecture-2-2026", title: "Culture Lecture 2 · Jiayu Cheng", titleZh: "文化讲座（二）· 程嘉钰", category: "Talk", date: "2026-09-15", when: "Tuesday 7:30 – 8:30 pm", whenZh: "周二晚上 7:30 – 8:30", externalUrl: CW },
  { slug: "lecture-1-2026", title: "Culture Lecture 1 · Dr Jason Lam", titleZh: "文化讲座（一）· 林子淳博士", category: "Talk", date: "2026-09-14", when: "Monday 7:30 – 8:30 pm", whenZh: "周一晚上 7:30 – 8:30", image: { src: "/img/h100.jpg", alt: "A lecture in the reading room", altZh: "阅览室里的讲座" }, externalUrl: CW },
  { slug: "exhibition-2026", title: "2026 Group Exhibition: Diaspora & Reunion", titleZh: "2026 主题艺术展《流散与团圆》", category: "Exhibition", date: "2026-09-14", when: "14–19 September · daily 10 am – 5 pm", whenZh: "9 月 14–19 日 · 每日上午 10:00 – 下午 5:00", image: { src: "/img/h245.jpg", alt: "The words 家的定義 on the exhibition wall", altZh: "展墙上的“家的定義”" }, externalUrl: CW },
];

/** Stories are written by staff in the CMS. None ship with the site. */
export const seedPosts: Post[] = [];
