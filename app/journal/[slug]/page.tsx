import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/content";
import { longDate } from "@/lib/site";
import { Band, TCard } from "@/components/blocks";
import { RichText } from "@/components/RichText";

export async function generateStaticParams() {
  const posts = await getPosts();
  // Cache Components needs at least one param; "welcome" 404s until real stories exist.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "welcome" }];
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { type: "article", images: [p.image.src] } };
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();
  const more = (await getPosts()).filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="phead">
        <div className="post">
          <p className="crumb"><Link href="/">Home</Link> / <Link href="/journal">Journal</Link></p>
          <span className="chip">{p.category}</span>
          <h1 style={{ marginTop: 22 }}>{p.title}</h1>
          <div className="by">
            {p.author && <span>By <b>{p.author}</b></span>}
            <span>{longDate(p.date)}</span>
            {p.readMinutes ? <span>{p.readMinutes} min read</span> : null}
          </div>
        </div>
      </section>
      <div className="wrap" style={{ padding: "0 var(--pad)" }}>
        <div className="hero-img" style={{ aspectRatio: "16/9", position: "relative" }}>
          <Image src={p.image.src} alt={p.image.alt} fill priority sizes="(max-width:1400px) 92vw, 1360px" />
        </div>
      </div>
      <section className="band">
        <div className="post prose">
          <RichText value={p.body} />
        </div>
      </section>
      {more.length > 0 && (
        <Band top={false}>
          <div className="head">
            <p className="label" style={{ margin: 0 }}>More stories</p>
            <Link className="pill line" href="/journal">All stories</Link>
          </div>
          <div className="more">
            {more.map((m) => (
              <TCard key={m.slug} href={`/journal/${m.slug}`} img={m.image} title={m.title} text={longDate(m.date)} />
            ))}
          </div>
        </Band>
      )}
    </>
  );
}
