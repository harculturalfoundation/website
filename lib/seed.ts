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
    title: "HAR Creative Week 2027 — Weakness & Strength",
    category: "Exhibition",
    date: "2027-12-31",
    dateTba: true,
    when: "Dates and venue to be announced",
    summary: "A newly curated group exhibition of Melbourne migrant artists, with lectures, an artist conversation, a Mandarin tour and a community concert.",
    image: { src: "/img/painting.jpg", alt: "Painting from the 2026 group exhibition: a girl holding a glowing flower in tall grass" },
    externalUrl: CW,
  },
  { slug: "hope-2026", title: "HOPE 2026 Candlelight Outdoor Concert", category: "Music", date: "2026-09-19", when: "Saturday 4:30 pm · Box Hill", image: { src: "/img/h204.jpg", alt: "Audience at the outdoor concert" }, externalUrl: CW },
  { slug: "mandarin-tour-2026", title: "Exhibition Guided Tour in Mandarin Chinese", category: "Exhibition", date: "2026-09-19", when: "Saturday 3:00 pm", image: { src: "/img/h145.jpg", alt: "An exhibition tour" }, externalUrl: CW },
  { slug: "artist-salon-2026", title: "Artist Salon by MCCC with HAR Creative Week", category: "Talk", date: "2026-09-19", when: "Saturday 2:00 pm", externalUrl: CW },
  { slug: "lecture-4-2026", title: "Culture Lecture 4 · Prof Yuanhua Yu", category: "Talk", date: "2026-09-17", when: "Thursday 7:30 – 8:30 pm", externalUrl: CW },
  { slug: "lecture-3-2026", title: "Culture Lecture 3 · Rev Dr Justin Tan", category: "Talk", date: "2026-09-16", when: "Wednesday 7:30 – 8:30 pm", externalUrl: CW },
  { slug: "lecture-2-2026", title: "Culture Lecture 2 · Jiayu Cheng", category: "Talk", date: "2026-09-15", when: "Tuesday 7:30 – 8:30 pm", externalUrl: CW },
  { slug: "lecture-1-2026", title: "Culture Lecture 1 · Dr Jason Lam", category: "Talk", date: "2026-09-14", when: "Monday 7:30 – 8:30 pm", image: { src: "/img/h100.jpg", alt: "A lecture in the reading room" }, externalUrl: CW },
  { slug: "exhibition-2026", title: "2026 Group Exhibition: Diaspora & Reunion", category: "Exhibition", date: "2026-09-14", when: "14–19 September · daily 10 am – 5 pm", image: { src: "/img/h245.jpg", alt: "The words 家的定義 on the exhibition wall" }, externalUrl: CW },
];

/** Stories are written by staff in the CMS. None ship with the site. */
export const seedPosts: Post[] = [];
