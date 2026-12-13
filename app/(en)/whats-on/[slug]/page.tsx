import { getEvents } from "@/lib/content";
import { EventView, eventMeta } from "@/views/Event";

export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/whats-on/[slug]">) {
  return eventMeta("en", (await params).slug);
}

export default async function Page({ params }: PageProps<"/whats-on/[slug]">) {
  return <EventView lang="en" slug={(await params).slug} />;
}
