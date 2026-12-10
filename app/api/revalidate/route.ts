import { revalidateTag } from "next/cache";

/**
 * Sanity webhook: on publish, POST here with header
 * `Authorization: Bearer <SANITY_REVALIDATE_SECRET>` and body {"_type": "event" | "post"}.
 */
export async function POST(req: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as { _type?: string };
  const tag = body._type === "post" ? "posts" : body._type === "event" ? "events" : null;
  if (!tag) return Response.json({ message: "Unknown type" }, { status: 400 });
  revalidateTag(tag, "max");
  return Response.json({ revalidated: tag });
}
