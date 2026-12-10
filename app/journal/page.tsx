import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/content";
import { longDate } from "@/lib/site";
import { Band, Fill, PageTitle, Story } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Journal · 山书心声",
  description: "Reading notes, artist conversations and stories from the programs of HAR Cultural Foundation.",
};

export default async function Journal() {
  const posts = await getPosts();
  const [feat, ...rest] = posts;
  return (
    <>
      <PageTitle title="Journal" crumb="Programs" lede="山书心声. Reading notes, artist conversations and stories from the programs of HAR Cultural Foundation." />
      <Band top={false}>
        {!feat && (
          <p className="empty center" style={{ padding: "24px 0 48px" }}>
            The first stories are on their way. In the meantime, visit the <Link className="tlink" href="/harbookclub">HAR Book Club</Link>.
          </p>
        )}
        {feat && (
          <Link className="feat" href={`/journal/${feat.slug}`}>
            <Fill img={feat.image} priority sizes="(max-width:1400px) 92vw, 1360px" />
            <span className="chip">{feat.category}</span>
            <div>
              <h2>{feat.title}</h2>
              <p>{feat.excerpt} {longDate(feat.date)}{feat.readMinutes ? ` · ${feat.readMinutes} min read` : ""}</p>
            </div>
          </Link>
        )}
        {rest.length > 0 && (
          <div className="jw">
            {rest.map((p) => (
              <Story key={p.slug} href={`/journal/${p.slug}`} img={p.image} chip={p.category} title={`— ${p.title}`} small={longDate(p.date)} />
            ))}
          </div>
        )}
      </Band>
    </>
  );
}
