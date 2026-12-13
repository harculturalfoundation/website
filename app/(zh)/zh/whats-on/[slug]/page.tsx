import { getEvents } from "@/lib/content";
import { EventView, eventMeta } from "@/views/Event";

export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/zh/whats-on/[slug]">) {
  return eventMeta("zh", (await params).slug);
}

export default async function Page({ params }: PageProps<"/zh/whats-on/[slug]">) {
  return <EventView lang="zh" slug={(await params).slug} />;
}
