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
          <div className="fcard bcopen" style={{ margin: "48px 0 8px", maxWidth: "none" }}>
            <div className="im">
              <Image src="/img/o07.jpg" alt="The entrance hall of HAR Book Club, with the 山書坊 sign" fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectPosition: "50% 60%" }} />
            </div>
            <div className="tx">
              <p className="label" style={{ color: "#6a665f", marginBottom: 14 }}>Open every week</p>
              <h2>HAR Book Club 山書坊</h2>
              <dl className="visitdl" style={{ marginTop: 8 }}>
                <dt>Open</dt><dd>Tuesday, Wednesday and Thursday</dd>
                <dt>Hours</dt><dd>10:00 am – 5:00 pm</dd>
                <dt>Entry</dt><dd>Free admission, open to all members of the general public</dd>
                <dt>Welcome</dt><dd>Volunteers are on hand to welcome you and help you find your way around</dd>
                <dt>Where</dt><dd>Rejoice Hall, 2–6 Oxford Street, Box Hill</dd>
              </dl>
              <p style={{ marginTop: 28 }}><Link className="pill" href="/harbookclub">About the Book Club</Link></p>
            </div>
          </div>
        </div>
        <EventList events={events} />
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="weekly">
            <Link href="/harbookclub">
              <Image src="/img/o32.jpg" alt="" fill sizes="(max-width:700px) 92vw, 50vw" />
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
