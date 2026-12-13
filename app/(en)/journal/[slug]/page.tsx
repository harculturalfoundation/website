import { getPosts } from "@/lib/content";
import { PostView, postMeta } from "@/views/Post";

export async function generateStaticParams() {
  const posts = await getPosts();
  // Cache Components needs at least one param; "welcome" 404s until real stories exist.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "welcome" }];
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  return postMeta("en", (await params).slug);
}

export default async function Page({ params }: PageProps<"/journal/[slug]">) {
  return <PostView lang="en" slug={(await params).slug} />;
}
