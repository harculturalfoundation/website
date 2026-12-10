import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getEvents } from "@/lib/content";
import { CW_URL } from "@/lib/site";
import { EventList } from "@/components/EventList";

export const metadata: Metadata = {
  title: "What’s On",
  description: "Talks, reading groups, exhibitions and gatherings from HAR Cultural Foundation in Box Hill.",
};

export default async function WhatsOn() {
  const events = await getEvents();
  return (
    <>
      <section className="ptitle">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link> / Programs</p>
          <h1>What’s On</h1>
          <p className="lede">Talks, reading groups, exhibitions and gatherings from HAR Cultural Foundation. All programs are free and open to the public unless noted.</p>
        </div>
        <EventList events={events} />
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="weekly">
            <Link href="/harbookclub">
              <Image src="/img/o38.jpg" alt="" fill sizes="(max-width:700px) 92vw, 50vw" />
              <div><h3>Every week at HAR Book Club</h3><p>Tuesday to Thursday, 10:00 am – 5:00 pm. Free admission, on-site reading, and study.</p></div>
            </Link>
            <a href={CW_URL} target="_blank" rel="noopener">
              <Image src="/img/h83.jpg" alt="" fill sizes="(max-width:700px) 92vw, 50vw" />
              <div><h3>HAR Creative Week ↗</h3><p>Our annual festival has its own site, with the full programme, artists and speakers.</p></div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
