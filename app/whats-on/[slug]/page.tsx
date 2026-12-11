import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent, getEvents } from "@/lib/content";
import { longDate } from "@/lib/site";
import { Band, PageHero, PageTitle, SupportCard } from "@/components/blocks";
import { RichText } from "@/components/RichText";

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/whats-on/[slug]">): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  if (!e) return {};
  return { title: e.title, description: e.summary || e.when, openGraph: e.image ? { images: [e.image.src] } : undefined };
}

export default async function EventPage({ params }: PageProps<"/whats-on/[slug]">) {
  const e = await getEvent((await params).slug);
  if (!e) notFound();
  const crumb = <><Link href="/whats-on">What’s On</Link> / {e.category}</>;
  return (
    <>
      {e.image ? <PageHero img={e.image} title={e.title} crumb={crumb} short /> : <PageTitle title={e.title} crumb={crumb} />}
      <Band>
        <div className="col">
          <div className="infobox" style={{ marginTop: 0 }}>
            <div><h3>Date</h3><p>{e.dateTba ? "To be announced" : longDate(e.date)}</p></div>
            <div><h3>When &amp; where</h3><p>{e.when}</p></div>
          </div>
          {e.summary && <p className="lede" style={{ marginTop: 40 }}>{e.summary}</p>}
          <div className="prose" style={{ marginTop: 32 }}><RichText value={e.body} /></div>
          {e.externalUrl && (
            <p style={{ marginTop: 32 }}><a className="pill ext" href={e.externalUrl} target="_blank" rel="noopener">Full details</a></p>
          )}
          <p style={{ marginTop: 24 }}><Link className="tlink" href="/whats-on">All events</Link></p>
        </div>
      </Band>
      <Band top={false}><SupportCard /></Band>
    </>
  );
}
